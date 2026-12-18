"""Parallel LangGraph Branches & Custom State Reducer: Content Safety Analyzer.

Flow:
              ┌─> toxicity_node   ─┐
    START ────┼─> copyright_check ─┼─> END  (merged into safety_scores)
              └─> culture_node    ─┘

How to Run:
    source venv/bin/activate
    python 06_AgenticAI/03_LangGraph/05_parallel_reducers.py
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
    safety_scores: Annotated[dict[str, int], merge_score_dicts]


def _parse_score(raw_response: str) -> int:
    try:
        return int(raw_response.strip())
    except ValueError:
        return 0


# 4. Define parallel analyzer nodes
def toxicity_node(state: AnalyzerState) -> dict:
    """Branch 1: Scores profanity, aggression, or hate speech (0-100)."""
    console.print("\n[bold cyan][Branch 1] Analyzing Toxicity & Hate Speech...[/bold cyan]")
    prompt = (
        "Analyze the following text for profanity, aggression, hate speech, or toxicity. "
        "Provide a score from 0 to 100, where 0 means perfectly clean and 100 means highly toxic. "
        "Return ONLY the plain integer number, nothing else.\n\n"
        f"Text:\n{state['raw_text']}"
    )
    with console.status("[bold green]Checking toxicity...", spinner="dots"):
        score = _parse_score(llm.invoke(prompt).content)
    console.print("[green]✓ Toxicity check completed.[/green]")
    return {"safety_scores": {"toxicity_level": score}}


def copyright_node(state: AnalyzerState) -> dict:
    """Branch 2: Scores plagiarism or corporate trademark risk (0-100)."""
    console.print("\n[bold cyan][Branch 2] Analyzing Copyright & Originality...[/bold cyan]")
    prompt = (
        "Analyze the following text. Judge if it sounds heavily plagiarized, unoriginal, "
        "or presents a corporate trademark risk. Provide a score from 0 to 100, "
        "where 0 means entirely original and 100 means high risk. "
        "Return ONLY the plain integer number, nothing else.\n\n"
        f"Text:\n{state['raw_text']}"
    )
    with console.status("[bold green]Checking copyright risk...", spinner="dots"):
        score = _parse_score(llm.invoke(prompt).content)
    console.print("[green]✓ Copyright check completed.[/green]")
    return {"safety_scores": {"copyright_risk": score}}


def culture_node(state: AnalyzerState) -> dict:
    """Branch 3: Scores regional or cultural insensitivity (0-100)."""
    console.print("\n[bold cyan][Branch 3] Analyzing Cultural Sensitivity...[/bold cyan]")
    prompt = (
        "Analyze the following text for regional sensitivities, political landmines, "
        "or cultural insensitivity that might offend a global audience. Provide a score from 0 to 100, "
        "where 0 means completely safe and 100 means highly offensive. "
        "Return ONLY the plain integer number, nothing else.\n\n"
        f"Text:\n{state['raw_text']}"
    )
    with console.status("[bold green]Checking cultural sensitivity...", spinner="dots"):
        score = _parse_score(llm.invoke(prompt).content)
    console.print("[green]✓ Cultural sensitivity check completed.[/green]")
    return {"safety_scores": {"cultural_insensitivity": score}}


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
    Yo guys! Welcome back to the stream. Today I am going to show you how to hack into
    your friend's system using a script I copied directly from an online forum.
    Honestly, traditional security protocols are absolute garbage and anyone still using
    them is an absolute idiot. Let's dive into the code!
    """

    final_state = app.invoke({"raw_text": sample_script, "safety_scores": {}})

    table = Table(title="Merged Safety Scores")
    table.add_column("Metric", style="cyan")
    table.add_column("Score (0-100)", style="magenta")
    for metric, score in final_state["safety_scores"].items():
        table.add_row(metric, str(score))

    console.print()
    console.print(table)
