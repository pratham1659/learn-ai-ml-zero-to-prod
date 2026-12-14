"""Interactive City Assistant Agent with Human-in-the-Loop Tool Approval.

Tools:
    - get_weather(city): Fetches live weather via OpenWeatherMap (OPENWEATHER_API_KEY).
    - get_news(city): Searches latest city news via Tavily (TAVILY_API_KEY).

Middleware:
    - human_approval: Asks for yes/no confirmation before running any tool.

How to Run:
    source venv/bin/activate
    python 05_GenerativeAI/05_Runnables_Tools_Agents/03_agents/city_agent.py
"""

import os
import requests
from dotenv import load_dotenv
from rich import print
from tavily import TavilyClient
from langchain_groq import ChatGroq
from langchain.tools import tool
from langchain_core.messages import ToolMessage
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_tool_call

# 1. Load environment variables
load_dotenv()
tavily_client = TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))


# 2. Define Weather and News tools
@tool
def get_weather(city: str) -> str:
    """Get current weather of a city."""
    api_key = os.getenv("OPENWEATHER_API_KEY")
    url = f"http://api.openweathermap.org/data/2.5/weather?q={city},IN&appid={api_key}&units=metric"
    data = requests.get(url, timeout=10).json()

    if str(data.get("cod")) != "200":
        return f"Error: {data.get('message', 'Could not fetch weather')}"

    temp = data["main"]["temp"]
    desc = data["weather"][0]["description"]
    return f"Weather in {city}: {desc}, {temp}°C"


@tool
def get_news(city: str) -> str:
    """Get latest news about a city."""
    response = tavily_client.search(
        query=f"latest news in {city}",
        search_depth="basic",
        max_results=3
    )
    results = response.get("results", [])
    if not results:
        return f"No news found for {city}"

    news_list = [
        f"- {r.get('title', 'No title')}\n  {r.get('url', '')}\n  {r.get('content', '')[:100]}..."
        for r in results
    ]
    return f"Latest news in {city}:\n\n" + "\n\n".join(news_list)


# 3. Human-in-the-loop approval middleware
@wrap_tool_call
def human_approval(request, handler):
    """Ask for human approval before every tool call."""
    tool_name = request.tool_call["name"]
    confirm = input(f"Agent wants to call '{tool_name}'. Approve? (yes/no): ")

    if confirm.lower() != "yes":
        return ToolMessage(
            content="Tool call denied by user.",
            tool_call_id=request.tool_call["id"]
        )
    return handler(request)


# 4. Build agent with ChatGroq
llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.3)

agent = create_agent(
    llm,
    tools=[get_weather, get_news],
    system_prompt="You are a helpful city assistant.",
    middleware=[human_approval],
)

# 5. Interactive CLI loop
print("City Agent ready! Type 'exit' to quit.")
while True:
    user_input = input("You: ")
    if user_input.lower() == "exit":
        break
    result = agent.invoke({"messages": [{"role": "user", "content": user_input}]})
    print("Bot:", result["messages"][-1].content)
