"""CLI Multi-Agent Research Pipeline with Rich Spinners and Markdown Output.

How to Run:
    source venv/bin/activate
    python 06_AgenticAI/projects/02_multi_agent_research/pipeline.py
"""

from rich.console import Console
from rich.markdown import Markdown
from agents import build_reader_agent, build_search_agent, writer_chain, critic_chain

console = Console()


def run_research_pipeline(topic: str) -> dict:
    state = {}

    # 1. Search Agent
    console.print("\n[bold cyan]Calling Agent 1:[/bold cyan] Search Agent (web_search)")
    with console.status("[bold green]Search Agent is searching the web...", spinner="dots"):
        search_agent = build_search_agent()
        search_result = search_agent.invoke({
            "messages": [("user", f"Find recent, reliable and detailed information about: {topic}")]
        })
        state["search_results"] = search_result["messages"][-1].content
    console.print("[green]✓ Search Agent completed.[/green]")

    # 2. Reader Agent
    console.print("\n[bold cyan]Calling Agent 2:[/bold cyan] Reader Agent (scrape_url)")
    with console.status("[bold green]Reader Agent is scraping top URL...", spinner="dots"):
        reader_agent = build_reader_agent()
        reader_result = reader_agent.invoke({
            "messages": [(
                "user",
                f"Based on the following search results about '{topic}', "
                f"pick the most relevant URL and scrape it for deeper content.\n\n"
                f"Search Results:\n{state['search_results'][:800]}"
            )]
        })
        state["scraped_content"] = reader_result["messages"][-1].content
    console.print("[green]✓ Reader Agent completed.[/green]")

    # 3. Writer Agent
    console.print("\n[bold cyan]Calling Agent 3:[/bold cyan] Writer Agent (writer_chain)")
    with console.status("[bold green]Writer Agent is drafting the report...", spinner="dots"):
        research_combined = (
            f"SEARCH RESULTS:\n{state['search_results']}\n\n"
            f"DETAILED SCRAPED CONTENT:\n{state['scraped_content']}"
        )
        state["report"] = writer_chain.invoke({
            "topic": topic,
            "research": research_combined
        })
    console.print("[green]✓ Writer Agent completed.[/green]")

    console.rule("[bold yellow]Final Research Report[/bold yellow]")
    console.print(Markdown(state["report"]))

    # 4. Critic Agent
    console.print("\n[bold cyan]Calling Agent 4:[/bold cyan] Critic Agent (critic_chain)")
    with console.status("[bold green]Critic Agent is reviewing the report...", spinner="dots"):
        state["feedback"] = critic_chain.invoke({"report": state["report"]})
    console.print("[green]✓ Critic Agent completed.[/green]")

    console.rule("[bold magenta]Critic Review[/bold magenta]")
    console.print(Markdown(state["feedback"]))

    return state


if __name__ == "__main__":
    topic = input("\nEnter a research topic: ").strip()
    if topic:
        run_research_pipeline(topic)
