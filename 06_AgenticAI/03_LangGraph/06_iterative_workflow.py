"""Iterative Tool-Calling LangGraph: LinkedIn Writer + Tavily Search + Reviewer Loop.

Problem Statement:
    So I want to post high-quality LinkedIn content, but a single LLM draft is
    often generic or outdated. I will build a loop where a Writer searches the
    web when needed and a strict Reviewer critiques until the post is ready.

Ideation:
    Topic ──> Writer Node ──(tool_calls?)──> Tavily Search ──> Reviewer Node
    [START]       ▲                                                │
                  └──────────────(rejected, attempt < 3)───────────┘
                                                                   └──(approved)──> [END]

How to Run:
    source venv/bin/activate
    python 06_AgenticAI/03_LangGraph/06_iterative_workflow.py
"""

from typing import Annotated, TypedDict

from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_tavily import TavilySearch
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages
from langgraph.prebuilt import ToolNode
from rich.console import Console
from rich.markdown import Markdown

# 1. Load environment variables, initialize Rich console, tools, and LLMs
load_dotenv()
console = Console()

search_tool = TavilySearch(max_results=3)
tools = [search_tool]

writer_llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.7)
writer_llm_with_tools = writer_llm.bind_tools(tools)
reviewer_llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.2)


# 2. Define shared State
class State(TypedDict):
    topic: str
    messages: Annotated[list, add_messages]
    draft: str
    review_feedback: str
    is_approved: bool
    attempt: int


WRITER_SYSTEM_PROMPT = (
    "You are an expert LinkedIn content writer. Your job is to write "
    "engaging, professional LinkedIn posts about the given topic. "
    "If the topic requires up-to-date information, statistics, or "
    "current trends, use the web search tool to gather fresh context "
    "before writing. If you have already received feedback on a "
    "previous draft, carefully address every point in the new draft. "
    "Rules for good LinkedIn posts: strong hook in the first line, "
    "1 clear takeaway, easy to skim (short paragraphs), around "
    "150-200 words, ends with a question or call-to-action to invite "
    "engagement. Do not use hashtags."
)

REVIEWER_SYSTEM_PROMPT = (
    "You are a strict LinkedIn content reviewer. You judge whether a "
    "post is publish-ready. Evaluate against these criteria:\n"
    "1. Strong hook in the first line\n"
    "2. One clear, valuable takeaway\n"
    "3. Easy to skim — uses short paragraphs\n"
    "4. Roughly 150-200 words\n"
    "5. Ends with an engaging question or CTA\n"
    "6. Professional but human tone (not corporate-robotic)\n"
    "7. No hashtags\n\n"
    "Respond in exactly this format:\n"
    "VERDICT: APPROVED or REJECTED\n"
    "FEEDBACK: <one short paragraph explaining why>\n\n"
    "Be strict but fair. Approve only if the post genuinely meets all "
    "criteria. Reject if even one criterion is clearly missing."
)


# 3. Define writer, tool, draft-extractor, and reviewer nodes
def writer_node(state: State) -> dict:
    """Writes (or rewrites) the LinkedIn post; may invoke Tavily search first."""
    topic = state["topic"]
    previous_feedback = state["review_feedback"]
    existing_messages = state.get("messages", [])

    if existing_messages and getattr(existing_messages[-1], "type", None) == "tool":
        console.print("[bold cyan]Writing draft with Tavily search results...[/bold cyan]")
        messages = [("system", WRITER_SYSTEM_PROMPT)] + list(existing_messages)
        with console.status("[bold green]Writer is drafting post...", spinner="dots"):
            response = writer_llm_with_tools.invoke(messages)
        console.print("[green]✓ Writer Node completed.[/green]")
        return {"messages": [response]}

    attempt = state.get("attempt", 0) + 1
    console.print(f"\n[bold cyan][Attempt {attempt}] Calling Writer Node...[/bold cyan]")
    if attempt == 1:
        user_message = (
            f"Write a LinkedIn post on this topic: {topic}. "
            "If you need current info, search the web first."
        )
    else:
        user_message = (
            f"Your previous draft on '{topic}' was rejected.\n\n"
            f"Reviewer feedback:\n{previous_feedback}\n\n"
            "Write a new, improved draft that fixes every issue mentioned."
        )

    messages = [("system", WRITER_SYSTEM_PROMPT), ("human", user_message)]
    with console.status("[bold green]Writer is drafting post...", spinner="dots"):
        response = writer_llm_with_tools.invoke(messages)
    console.print("[green]✓ Writer Node completed.[/green]")

    return {
        "messages": [("human", user_message), response],
        "attempt": attempt,
    }


tool_node = ToolNode(tools)


def extract_draft_node(state: State) -> dict:
    """Pulls the final writer text out of messages into state['draft']."""
    draft = state["messages"][-1].content
    return {"draft": draft}


def reviewer_node(state: State) -> dict:
    """Reviews the draft and returns approval status + actionable feedback."""
    console.print("\n[bold cyan]Calling Reviewer Node...[/bold cyan]")
    prompt = f"Review this LinkedIn post draft:\n{state['draft']}\nGive your review."

    with console.status("[bold green]Reviewer is evaluating draft...", spinner="dots"):
        review_text = reviewer_llm.invoke(
            [("system", REVIEWER_SYSTEM_PROMPT), ("human", prompt)]
        ).content.strip()

    is_approved = "APPROVED" in review_text.upper().split("FEEDBACK")[0]
    feedback = (
        review_text.split("FEEDBACK:", 1)[1].strip()
        if "FEEDBACK:" in review_text
        else review_text
    )

    verdict_style = "green" if is_approved else "yellow"
    verdict_label = "APPROVED" if is_approved else "REJECTED"
    console.print(f"[{verdict_style}]Verdict: {verdict_label}[/{verdict_style}] — {feedback}")

    return {"review_feedback": feedback, "is_approved": is_approved}


# 4. Define conditional routing functions
def should_use_tool(state: State) -> str:
    last_message = state["messages"][-1]
    if getattr(last_message, "tool_calls", None):
        console.print("[dim]→ Routing to Tavily Search ToolNode...[/dim]")
        return "tools"
    return "extract_draft"


def should_stop_looping(state: State) -> str:
    if state["is_approved"]:
        console.print("[green]✓ Post approved. Finishing workflow.[/green]")
        return END
    if state["attempt"] >= 3:
        console.print("[yellow]Reached max 3 attempts. Finishing workflow.[/yellow]")
        return END
    return "writer"


# 5. Build and compile the StateGraph
graph = StateGraph(State)
graph.add_node("writer", writer_node)
graph.add_node("tools", tool_node)
graph.add_node("extract_draft", extract_draft_node)
graph.add_node("reviewer", reviewer_node)

graph.add_edge(START, "writer")
graph.add_conditional_edges("writer", should_use_tool)
graph.add_edge("tools", "writer")
graph.add_edge("extract_draft", "reviewer")
graph.add_conditional_edges("reviewer", should_stop_looping)

app = graph.compile()

# 6. Run the interactive CLI workflow
if __name__ == "__main__":
    console.print("[bold magenta]LinkedIn Post Generator (Writer + Search + Reviewer)[/bold magenta]")
    topic = console.input("\n[bold]What topic do you want a LinkedIn post about?[/bold] ").strip()

    if not topic:
        console.print("[yellow]No topic given. Exiting.[/yellow]")
    else:
        final_state = app.invoke({
            "topic": topic,
            "messages": [],
            "draft": "",
            "review_feedback": "",
            "is_approved": False,
            "attempt": 0,
        })

        console.print(
            f"\n[bold magenta]Final LinkedIn Post[/bold magenta] "
            f"(Attempts: {final_state['attempt']} | Approved: {final_state['is_approved']})\n"
        )
        console.print(Markdown(final_state["draft"]))
