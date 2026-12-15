"""Streamlit City Assistant Agent with Tool Approval Controls.

Tools:
    - get_weather(city): Fetches live weather via Open-Meteo (free, no API key needed).
    - get_news(city): Searches latest city news via Tavily (TAVILY_API_KEY).

How to Run:
    source venv/bin/activate
    streamlit run 05_GenerativeAI/05_Runnables_Tools_Agents/03_agents/city_agent.py
"""

import os
import requests
import streamlit as st
from dotenv import load_dotenv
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
    geo = requests.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        params={"name": city, "count": 1},
        timeout=10
    ).json()

    results = geo.get("results")
    if not results:
        return f"City '{city}' not found."

    loc = results[0]
    weather = requests.get(
        "https://api.open-meteo.com/v1/forecast",
        params={"latitude": loc["latitude"], "longitude": loc["longitude"], "current_weather": True},
        timeout=10
    ).json().get("current_weather", {})

    temp = weather.get("temperature")
    wind = weather.get("windspeed")
    return f"Weather in {loc['name']}: {temp}°C, wind speed {wind} km/h"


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


# 3. Streamlit UI & Tool Approval Controls
st.set_page_config(page_title="City Assistant Agent", page_icon="🌆", layout="centered")
st.title("🌆 City Assistant Agent")
st.caption("Ask for live weather or latest news in any city (powered by ChatGroq + Tavily).")

with st.sidebar:
    st.header("🔐 Tool Permissions")
    allow_weather = st.checkbox("Allow Weather Tool (get_weather)", value=True)
    allow_news = st.checkbox("Allow News Tool (get_news)", value=True)
    if st.button("🔄 Reset Chat"):
        st.session_state.chat_history = []
        st.rerun()

allowed_tools = set()
if allow_weather:
    allowed_tools.add("get_weather")
if allow_news:
    allowed_tools.add("get_news")


@wrap_tool_call
def human_approval(request, handler):
    """Allow or block tool calls based on sidebar permissions."""
    tool_name = request.tool_call["name"]
    if tool_name not in allowed_tools:
        return ToolMessage(
            content=f"Tool '{tool_name}' was denied by user.",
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

# 5. Chat history & input
if "chat_history" not in st.session_state:
    st.session_state.chat_history = []

for msg in st.session_state.chat_history:
    with st.chat_message(msg["role"]):
        st.write(msg["content"])

user_input = st.chat_input("Ask about weather or news in a city (e.g. Delhi, Mumbai)...")
if user_input:
    st.session_state.chat_history.append({"role": "user", "content": user_input})
    with st.chat_message("user"):
        st.write(user_input)

    with st.spinner("Thinking..."):
        result = agent.invoke({"messages": [{"role": "user", "content": user_input}]})
        reply = result["messages"][-1].content

    st.session_state.chat_history.append({"role": "assistant", "content": reply})
    with st.chat_message("assistant"):
        st.write(reply)
