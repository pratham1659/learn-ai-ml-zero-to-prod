"""Human-in-the-Loop (HITL) LangGraph: LinkedIn Writer + Interrupt Approval Gate.

Problem Statement:
    So I want AI to draft my LinkedIn posts, but I do not want it to publish
    without my approval. I will pause the graph before finishing so I can
    review the draft and either approve it or send feedback for a rewrite.

Ideation:
    Topic ──> Writer Node ──> Human Review [interrupt()] ──(approved / max 3)──> [END]
    [START]       ▲                     │
                  └─────(feedback)──────┘

How to Run:
    source venv/bin/activate
    python 06_AgenticAI/03_LangGraph/07_human_in_the_loop.py
"""

from typing import Annotated, TypedDict

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages
from langgraph.types import Command, interrupt
from rich.console import Console
from rich.markdown import Markdown

# 1. Load environment variables, initialize Rich console and LLM
load_dotenv()
console = Console()
writer_llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.7)


# 2. Define shared State
class State(TypedDict):
    topic: str
    messages: Annotated[list, add_messages]
    draft: str
    review_feedback: str
    is_approved: bool
    attempt: int


WRITER_SYSTEM_PROMPT = (
    "You are an expert LinkedIn content writer. Write engaging, professional "
    "LinkedIn posts about the given topic. "
    "Rules: strong hook in the first line, one clear takeaway, easy to skim "
    "with short paragraphs, roughly 150-200 words, end with an engaging "
    "question or CTA, no hashtags. "
    "If you receive feedback on a previous draft, address every point carefully."
)


# 3. Define writer and HITL review nodes
def writer_node(state: State) -> dict:
    """Writes (or rewrites) the LinkedIn post."""
    attempt = state.get("attempt", 0) + 1
    topic = state["topic"]
    previous_feedback = state.get("review_feedback", "")

    console.print(f"\n[bold cyan][Attempt {attempt}] Calling Writer Node...[/bold cyan]")
    if attempt == 1:
        user_message = f"Write a LinkedIn post on this topic: {topic}"
    else:
        user_message = (
            f"Your previous draft on '{topic}' was rejected.\n\n"
            f"Reviewer feedback:\n{previous_feedback}\n\n"
            "Write a NEW improved LinkedIn post that fixes every issue mentioned."
        )

    messages = [("system", WRITER_SYSTEM_PROMPT), ("human", user_message)]
    with console.status("[bold green]Writer is drafting post...", spinner="dots"):
        draft = writer_llm.invoke(messages).content
    console.print("[green]✓ Writer Node completed.[/green]")

    return {"draft": draft, "attempt": attempt}


def human_review_node(state: State) -> dict:
    """Pauses the graph via interrupt() and waits for human approval or feedback."""
    console.print(f"\n[bold yellow][HITL Gate — Attempt {state['attempt']}][/bold yellow]")
    human_response = interrupt({
        "draft": state["draft"],
        "attempt": state["attempt"],
        "instruction": "Type 'approved' to accept, or type feedback to request a rewrite.",
    })

    response = human_response.strip()
    if response.lower() in {"approved", "approve", "yes", "ok", "good"}:
        return {"is_approved": True, "review_feedback": "Approved by human."}
    return {"is_approved": False, "review_feedback": response}


# 4. Define conditional routing after human review
def should_stop_looping(state: State) -> str:
    if state["is_approved"]:
        console.print("[green]✓ Approved by human. Ending workflow.[/green]")
        return END
    if state["attempt"] >= 3:
        console.print("[yellow]Reached max 3 attempts. Ending with last draft.[/yellow]")
        return END
    console.print(f"[cyan]→ Looping back to writer for attempt {state['attempt'] + 1}...[/cyan]")
    return "writer"


# 5. Build and compile the StateGraph with MemorySaver checkpointer
graph = StateGraph(State)
graph.add_node("writer", writer_node)
graph.add_node("human_review", human_review_node)

graph.add_edge(START, "writer")
graph.add_edge("writer", "human_review")
graph.add_conditional_edges(
    "human_review",
    should_stop_looping,
    {"writer": "writer", END: END},
)

app = graph.compile(checkpointer=MemorySaver())

# 6. Run the interactive pause/resume HITL loop
if __name__ == "__main__":
    console.print("[bold magenta]LinkedIn Post Generator (HITL Edition)[/bold magenta]")
    topic = console.input("\n[bold]What topic do you want a LinkedIn post about?[/bold] ").strip()

    if not topic:
        console.print("[yellow]No topic given. Exiting.[/yellow]")
    else:
        config = {"configurable": {"thread_id": "linkedin_session_1"}}
        result = app.invoke(
            {
                "topic": topic,
                "messages": [],
                "draft": "",
                "review_feedback": "",
                "is_approved": False,
                "attempt": 0,
            },
            config=config,
        )

        while "__interrupt__" in result:
            interrupt_data = result["__interrupt__"][0].value
            console.print(f"\n[bold cyan]Draft for Review (Attempt {interrupt_data['attempt']}):[/bold cyan]\n")
            console.print(Markdown(interrupt_data["draft"]))
            console.print(f"\n[dim]{interrupt_data['instruction']}[/dim]")

            human_input = console.input("\n[bold]Your response:[/bold] ").strip()
            result = app.invoke(Command(resume=human_input), config=config)

        console.print(
            f"\n[bold magenta]Final LinkedIn Post[/bold magenta] "
            f"(Attempts: {result['attempt']} | Approved: {result['is_approved']})\n"
        )
        console.print(Markdown(result["draft"]))
