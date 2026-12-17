"""CLI Search + Weather AI Assistant using create_agent, ChatGroq, and Rich Markdown.

How to Run:
    source venv/bin/activate
    python 05_GenerativeAI/projects/weather_agent/main.py
"""

import os
from pathlib import Path
import requests
from dotenv import load_dotenv
from rich.console import Console
from rich.markdown import Markdown
from langchain_groq import ChatGroq
from langchain.tools import tool
from langchain.agents import create_agent
from langchain_tavily import TavilySearch

# 1. Load environment variables (root .env + local weather_agent/.env)
load_dotenv(Path(__file__).resolve().parents[3] / ".env")
load_dotenv(Path(__file__).resolve().parent / ".env")
console = Console()
WEATHERSTACK_API_KEY = os.getenv("WEATHERSTACK_API_KEY")

# 2. Define tools
search_tool = TavilySearch(max_results=2)


@tool
def get_weather_data(city: str) -> str:
    """Fetch current weather information for a city."""
    url = f"http://api.weatherstack.com/current?access_key={WEATHERSTACK_API_KEY}&query={city}"
    data = requests.get(url, timeout=10).json()

    if "current" not in data:
        return f"Could not fetch weather data for {city}"

    return (
        f"City: {city}\n"
        f"Temperature: {data['current']['temperature']}°C\n"
        f"Weather: {data['current']['weather_descriptions'][0]}\n"
        f"Humidity: {data['current']['humidity']}%"
    )


# 3. Create agent with ChatGroq
llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0)

agent = create_agent(
    llm,
    tools=[search_tool, get_weather_data],
    system_prompt="You are a helpful AI assistant with web search and weather tools.",
)

# 4. Interactive terminal loop (keeps running until 'exit' or '0')
console.print("[bold green]Weather & Search Agent ready![/bold green] Type 'exit' or '0' to quit.")
while True:
    query = input("\nYou: ").strip()
    if query.lower() in {"exit", "0"}:
        break
    if not query:
        continue

    with console.status("[bold green]Agent is thinking...", spinner="dots"):
        result = agent.invoke({"messages": [{"role": "user", "content": query}]})

    console.rule("[bold cyan]Final Response[/bold cyan]")
    console.print(Markdown(result["messages"][-1].content))
