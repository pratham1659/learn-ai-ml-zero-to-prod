"""Parallel LangGraph Branches & Custom State Reducer: Content Safety Analyzer.

Problem Statement:
    In this project, we build an automated AI Content Moderation & Brand Safety
    Pipeline using LangGraph and Groq.

    Instead of processing an input text sequentially (which is slow and
    inefficient), our pipeline takes any raw piece of text—whether it's a video
    script, a blog draft, or a user comment—and broadcasts it to three
    specialized AI Agents running simultaneously in parallel. Each agent
    evaluates the text from a completely different perspective and scores it on a
    scale from 0 to 100.

Project Idea (3 Parallel Agents):
    - The Toxicity Monitor: Scans the text for aggressive language, profanity,
      or hate speech.
    - The Copyright Cop: Analyzes the text for plagiarism, trademark violations,
      or unoriginal copy risks.
    - The Cultural Guide: Flags regional sensitivities or political landmines
      that could offend a global audience.

Ideation:
                 ┌─> Toxicity Node  (Scores 0-100) ─┐
    Raw Script ──┼─> Copyright Node (Scores 0-100) ─┼─> Merged safety_scores
    [START]      └─> Culture Node   (Scores 0-100) ─┘   [END]

How to Run:
    source venv/bin/activate
    python 06_AgenticAI/03_LangGraph/05_parallel_workflow.py
"""

from typing import Annotated, TypedDict

from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langgraph.graph import END, START, StateGraph
from rich.console import Console
from rich.table import Table

# 1. Load environment variables (GROQ_API_KEY), initialize Rich console and LLM
load_dotenv()
console = Console()
llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.1)


# 2. Define custom reducer so parallel branches merge into one dictionary
def merge_score_dicts(existing: dict, newupdate: dict) -> dict:
    if existing is None:
        return newupdate
    return {**existing, **newupdate}


# 3. Define shared State with the Annotated reducer
class AnalyzerState(TypedDict):
    raw_text: str
    safety_scores: Annotated[dict[str, dict], merge_score_dicts]


def _parse_score_and_review(raw_response: str) -> dict:
    score = 0
    review = "No review provided."
    for line in raw_response.strip().splitlines():
        upper = line.upper()
        if upper.startswith("SCORE:"):
            digits = "".join(ch for ch in line.split(":", 1)[1] if ch.isdigit())
            score = int(digits) if digits else 0
        elif upper.startswith("REVIEW:"):
            review = line.split(":", 1)[1].strip() or review
    return {"score": score, "review": review}


# 4. Define parallel analyzer nodes
def toxicity_node(state: AnalyzerState) -> dict:
    """Branch 1: Scores profanity, aggression, or hate speech (0-100)."""
    prompt = (
        "Analyze the following text for profanity, aggression, hate speech, or toxicity. "
        "Provide a score from 0 to 100 (0 = perfectly clean, 100 = highly toxic) and a short 1-sentence review.\n"
        "Respond in exactly this format:\n"
        "SCORE: <integer 0-100>\n"
        "REVIEW: <one short sentence explaining why>\n\n"
        f"Text:\n{state['raw_text']}"
    )
    result = _parse_score_and_review(llm.invoke(prompt).content)
    console.print("[green]✓ Toxicity Monitor completed.[/green]")
    return {"safety_scores": {"toxicity_level": result}}


def copyright_node(state: AnalyzerState) -> dict:
    """Branch 2: Scores plagiarism or corporate trademark risk (0-100)."""
    prompt = (
        "Analyze the following text for plagiarism, unoriginality, or corporate trademark risk. "
        "Provide a score from 0 to 100 (0 = entirely original, 100 = high risk) and a short 1-sentence review.\n"
        "Respond in exactly this format:\n"
        "SCORE: <integer 0-100>\n"
        "REVIEW: <one short sentence explaining why>\n\n"
        f"Text:\n{state['raw_text']}"
    )
    result = _parse_score_and_review(llm.invoke(prompt).content)
    console.print("[green]✓ Copyright Cop completed.[/green]")
    return {"safety_scores": {"copyright_risk": result}}


def culture_node(state: AnalyzerState) -> dict:
    """Branch 3: Scores regional or cultural insensitivity (0-100)."""
    prompt = (
        "Analyze the following text for regional sensitivities, political landmines, or cultural insensitivity. "
        "Provide a score from 0 to 100 (0 = completely safe, 100 = highly offensive) and a short 1-sentence review.\n"
        "Respond in exactly this format:\n"
        "SCORE: <integer 0-100>\n"
        "REVIEW: <one short sentence explaining why>\n\n"
        f"Text:\n{state['raw_text']}"
    )
    result = _parse_score_and_review(llm.invoke(prompt).content)
    console.print("[green]✓ Cultural Guide completed.[/green]")
    return {"safety_scores": {"cultural_insensitivity": result}}


# 5. Build the StateGraph and wire parallel fan-out / fan-in edges
builder = StateGraph(AnalyzerState)
builder.add_node("toxicity_node", toxicity_node)
builder.add_node("copyright_check", copyright_node)
builder.add_node("culture_node", culture_node)

builder.add_edge(START, "toxicity_node")
builder.add_edge(START, "copyright_check")
builder.add_edge(START, "culture_node")

builder.add_edge("toxicity_node", END)
builder.add_edge("copyright_check", END)
builder.add_edge("culture_node", END)

# 6. Compile and run the workflow
app = builder.compile()

if __name__ == "__main__":
    sample_script = """
    In modern cloud-native engineering, teams are racing to ship AI-powered developer
    platforms faster than ever before. Instead of building authentication, rate limiting,
    and observability from scratch, many startups simply copy configuration templates
    from public GitHub repositories and ship them straight to production. While that
    approach speeds up initial prototypes, blindly pasting unverified snippets often
    introduces hidden licensing conflicts, proprietary trademark references, and fragile
    security defaults. Worse, heated debates on engineering forums frequently dismiss
    legacy enterprise teams as completely incompetent for preferring battle-tested
    monoliths over bleeding-edge microservices. In reality, architecture choices depend
    heavily on regional compliance rules, team size, and operational maturity. A workflow
    that thrives in a San Francisco startup may fail regulatory audits in Europe or face
    bandwidth constraints across emerging developer markets in Asia. When tech writers
    and creators publish tutorials for a global audience, balancing sharp technical
    opinions with respectful tone, original code examples, and cultural awareness turns
    a noisy rant into genuinely useful engineering guidance. Before hitting publish on
    any technical article or video script, running automated moderation checks ensures
    your content stays original, constructive, and safe for developers everywhere.
    """

    console.print("\n[bold cyan]Broadcasting script to 3 parallel safety agents...[/bold cyan]")
    with console.status(
        "[bold green]Running Toxicity Monitor, Copyright Cop & Cultural Guide in parallel...",
        spinner="dots",
    ):
        final_state = app.invoke({"raw_text": sample_script, "safety_scores": {}})

    table = Table(title="Merged Safety Scores")
    table.add_column("Metric", style="cyan")
    table.add_column("Score (0-100)", style="magenta")
    table.add_column("Review", style="white")
    for metric, details in final_state["safety_scores"].items():
        table.add_row(metric, str(details["score"]), details["review"])

    console.print()
    console.print(table)
