"""Streamlit Tool-Calling Demo with Full Message History Inspector.

Tools:
    - get_text_length(text): Counts characters in text.
    - get_word_count(text): Counts words in text.
    - to_uppercase(text): Converts text to uppercase.

How to Run:
    source venv/bin/activate
    streamlit run 05_GenerativeAI/05_Runnables_Tools_Agents/02_tools/tools_ui.py
"""

import streamlit as st
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain.tools import tool
from langchain_core.messages import HumanMessage

# 1. Load environment and model
load_dotenv()
llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.3)


# 2. Define tools
@tool
def get_text_length(text: str) -> int:
    """Returns the number of characters in a given text."""
    return len(text)


@tool
def get_word_count(text: str) -> int:
    """Returns the number of words in a given text."""
    return len(text.split())


@tool
def to_uppercase(text: str) -> str:
    """Converts a given text to uppercase."""
    return text.upper()


tools = {
    "get_text_length": get_text_length,
    "get_word_count": get_word_count,
    "to_uppercase": to_uppercase,
}
llm_with_tools = llm.bind_tools(list(tools.values()))


def run_chat(user_input: str, use_tools: bool):
    turn_messages = [HumanMessage(content=user_input)]
    active_llm = llm_with_tools if use_tools else llm

    result = active_llm.invoke(turn_messages)
    turn_messages.append(result)

    while use_tools and result.tool_calls:
        for tool_call in result.tool_calls:
            tool_message = tools[tool_call["name"]].invoke(tool_call)
            turn_messages.append(tool_message)
        result = active_llm.invoke(turn_messages)
        turn_messages.append(result)

    return result.content, turn_messages


# 3. Streamlit UI
st.set_page_config(page_title="Tool Calling & Message History", page_icon="🛠️", layout="centered")
st.title("🛠️ Tool Calling & Message History")
st.caption("Compare ChatGroq with and without tools, and inspect every HumanMessage, AIMessage, and ToolMessage.")

with st.sidebar:
    st.header("⚙️ Settings")
    use_tools = st.checkbox("Enable Tools (bind_tools)", value=True)
    if st.button("🔄 Reset Chat"):
        st.session_state.chat_history = []
        st.rerun()

if "chat_history" not in st.session_state:
    st.session_state.chat_history = []

for entry in st.session_state.chat_history:
    with st.chat_message("user"):
        st.write(entry["user"])
    with st.chat_message("assistant"):
        st.write(entry["answer"])
        with st.expander("🔍 Inspect Message History (HumanMessage / AIMessage / ToolMessage)"):
            for msg in entry["messages"]:
                st.markdown(f"**`{type(msg).__name__}`**")
                st.code(repr(msg), language="python")

user_input = st.chat_input("Try: How many characters and words are in 'Hello Generative AI'?")
if user_input:
    with st.chat_message("user"):
        st.write(user_input)

    with st.spinner("Running..."):
        answer, turn_messages = run_chat(user_input, use_tools=use_tools)

    st.session_state.chat_history.append({
        "user": user_input,
        "answer": answer,
        "messages": turn_messages,
    })

    with st.chat_message("assistant"):
        st.write(answer)
        with st.expander("🔍 Inspect Message History (HumanMessage / AIMessage / ToolMessage)"):
            for msg in turn_messages:
                st.markdown(f"**`{type(msg).__name__}`**")
                st.code(repr(msg), language="python")
