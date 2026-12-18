"""Sequential LangGraph Pipeline: Copyeditor -> Scriptwriter -> Hinglish Translator.

Problem Statement:
    So I am a content creator and I write scripts, but the raw script is not as
    good as I want, so I will create a multi-stage content pipeline to generate
    a good script.

Ideation:
    Raw Data ──> Editor Node ──> Scriptwriter Node ──> Hinglish Node ──> Output
    [START]      (Cleans up      (Formats into an      (Converts it      [END]
                  grammar)        engaging script)      into Hinglish)

How to Run:
    source venv/bin/activate
    python 06_AgenticAI/03_LangGraph/04_sequential_graph.py
"""

from typing import TypedDict

from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langgraph.graph import END, START, StateGraph
from rich.console import Console
from rich.markdown import Markdown

# 1. Load environment variables (GROQ_API_KEY), initialize Rich console and LLM
load_dotenv()
console = Console()
llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.7)


# 2. Define the shared State passed sequentially between nodes
class pipelinestate(TypedDict):
    raw_input: str
    edited_text: str
    script_text: str
    final_output: str


# 3. Define stage nodes (each node shows terminal progress and updates state)
def editor_node(state: pipelinestate) -> dict:
    """Stage 1: Cleans up grammar, removes typos, and refines the tone."""
    console.print("\n[bold cyan][1/3] Calling Editor Node...[/bold cyan]")
    prompt = (
        "You are an expert copyeditor. Clean up the following raw text. "
        "Fix any grammatical errors, spelling mistakes, and smooth out the transition flow "
        "while keeping the core message intact. Return only the edited text.\n\n"
        f"Text:\n{state['raw_input']}"
    )
    with console.status("[bold green]Editing and refining raw text...", spinner="dots"):
        response = llm.invoke(prompt)
    console.print("[green]✓ Editor Node completed.[/green]")
    return {"edited_text": response.content.strip()}


def scriptwriter_node(state: pipelinestate) -> dict:
    """Stage 2: Formats the clean text into an engaging video script style."""
    console.print("\n[bold cyan][2/3] Calling Scriptwriter Node...[/bold cyan]")
    prompt = (
        "You are a charismatic YouTube content creator. Take this edited text and transform "
        "it into a highly engaging, punchy, conversational video script hook. Make it sound "
        "like a real person speaking passionately. Return only the script content.\n\n"
        f"Edited Text:\n{state['edited_text']}"
    )
    with console.status("[bold green]Writing engaging video script...", spinner="dots"):
        response = llm.invoke(prompt)
    console.print("[green]✓ Scriptwriter Node completed.[/green]")
    return {"script_text": response.content.strip()}


def translator_node(state: pipelinestate) -> dict:
    """Stage 3: Translates the script into natural flowing Hinglish."""
    console.print("\n[bold cyan][3/3] Calling Hinglish Translator Node...[/bold cyan]")
    prompt = (
        "You are an expert content localizer for the Indian market. Take the following script "
        "and convert it into natural, flowing 'Hinglish'. Do not simply translate it sentence-by-sentence "
        "or repeat information. Alternating comfortably between Hindi and English phrases just like "
        "an intellectual tech educator would speak naturally on a live stream. Keep the energy high! "
        "Return only the final Hinglish text.\n\n"
        f"Script:\n{state['script_text']}"
    )
    with console.status("[bold green]Translating script into Hinglish...", spinner="dots"):
        response = llm.invoke(prompt)
    console.print("[green]✓ Translator Node completed.[/green]")
    return {"final_output": response.content.strip()}


# 4. Build the StateGraph and register nodes
graph = StateGraph(pipelinestate)
graph.add_node("editor", editor_node)
graph.add_node("scriptwriter", scriptwriter_node)
graph.add_node("translator", translator_node)

# 5. Connect sequential edges (one node after another)
graph.add_edge(START, "editor")
graph.add_edge("editor", "scriptwriter")
graph.add_edge("scriptwriter", "translator")
graph.add_edge("translator", END)

# 6. Compile and run the workflow
app = graph.compile()

if __name__ == "__main__":
    result = app.invoke({
        "raw_input": (
            "AI agents are the future of tech. They can think, plan, and act on their own. "
            "LangGraph helps you build these agents with proper control and memory."
        )
    })

    console.print("\n[bold magenta]Final Hinglish Output:[/bold magenta]\n")
    console.print(Markdown(result["final_output"]))
