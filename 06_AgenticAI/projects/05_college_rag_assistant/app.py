"""Conditional RAG College Assistant (Streamlit UI).

Problem Statement:
    So let's say there are 3 branches in our college: BCA, BBA, and B.Com.
    A student will choose one of these 3 options, and then a chatbot will be
    activated. You can ask any question to that chatbot, but the LLM does not
    have knowledge of the college programme. For that, you have 2 PDFs: the
    first one is for academics, and the second one is for fee-related things.
    Technically, we have 3 conditional paths, and every path's response
    converges to a single response node:
      1. Answering the question using the academic PDF (using RAG)
      2. Answering the question using the fee PDF (using RAG)
      3. Answering general questions based on the LLM's own knowledge

Ideation:
                        ┌─> academic_rag ─┐
    Query -> classifier ┼─> fee_rag      ─┼─> response -> [END]
    [START]             └─> general      ─┘

How to Run:
    source venv/bin/activate
    streamlit run 06_AgenticAI/projects/05_college_rag_assistant/app.py
"""

import os
from typing import Annotated, TypedDict

import streamlit as st
from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader
from langchain_community.vectorstores import FAISS
from langchain_groq import ChatGroq
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages

load_dotenv()

# 1. Page config
st.set_page_config(
    page_title="College Assistant",
    page_icon="🎓",
    layout="centered",
)


# 2. Build and cache FAISS RAG retrievers + LLM
@st.cache_resource(show_spinner="Loading knowledge base...")
def load_resources():
    embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

    def build_retriver(pdf_path: str):
        loader = PyPDFLoader(pdf_path)
        document = loader.load()

        splitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100)
        chunks = splitter.split_documents(document)
        vectorstore = FAISS.from_documents(chunks, embeddings)
        return vectorstore.as_retriever(search_kwargs={"k": 4})

    base_dir = os.path.dirname(os.path.abspath(__file__))
    acedemic_retriever = build_retriver(os.path.join(base_dir, "academics_handbook.pdf"))
    fee_retriever = build_retriver(os.path.join(base_dir, "fee_structure.pdf"))
    llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.4)

    return acedemic_retriever, fee_retriever, llm


acedemic_retriever, fee_retriever, llm = load_resources()


# 3. Define shared State
class State(TypedDict):
    programme: str
    messages: Annotated[list, add_messages]
    query_type: str
    retrieved_context: str


# 4. Define classifier, RAG branch nodes, and final response node
def classifier_node(state: State) -> dict:
    """Classify the latest user message into 'academic', 'fee', or 'general'."""
    last_message = state["messages"][-1].content

    prompt = (
        "Classify the following student query into exactly one category: "
        "'academic', 'fee', or 'general'.\n\n"
        "Use 'academic' for questions about attendance, exams, grading, credits, "
        "promotion, course structure, summer training, or degree requirements.\n"
        "Use 'fee' for questions about tuition, payment, refund, late charges, "
        "scholarships, or any money-related topic.\n"
        "Use 'general' for greetings, casual talk, or anything not related to "
        "the college rules or fee.\n\n"
        f"Query: {last_message}\n\n"
        "Return only one word: academic, fee, or general."
    )

    category = llm.invoke(prompt).content.strip().lower()
    if "academic" in category:
        category = "academic"
    elif "fee" in category:
        category = "fee"
    else:
        category = "general"

    return {"query_type": category}


def academic_rag_node(state: State) -> dict:
    """Retrieve relevant chunks from the academics handbook."""
    query = state["messages"][-1].content
    docs = acedemic_retriever.invoke(query)
    context = "\n\n".join([doc.page_content for doc in docs])
    return {"retrieved_context": context}


def fee_rag_node(state: State) -> dict:
    """Retrieve relevant chunks from the fee structure PDF."""
    query = state["messages"][-1].content
    docs = fee_retriever.invoke(query)
    context = "\n\n".join([doc.page_content for doc in docs])
    return {"retrieved_context": context}


def general_node(state: State) -> dict:
    """Bypass retrieval for general queries."""
    return {"retrieved_context": "NO_RETRIEVAL_NEEDED"}


def response_node(state: State) -> dict:
    """Generate the final answer personalized to the student's programme."""
    query = state["messages"][-1].content
    programme = state.get("programme", "Unknown")
    context = state["retrieved_context"]

    if context == "NO_RETRIEVAL_NEEDED":
        prompt = (
            f"You are a friendly college assistant talking to a {programme} student. "
            f"Answer this question using your own general knowledge:\n\n{query}"
        )
    else:
        prompt = (
            f"You are a college assistant helping a {programme} student. "
            f"Use the following context from the official college documents to answer "
            f"the question accurately. If the context mentions specific figures for "
            f"different programmes, highlight the one relevant to {programme} if possible.\n\n"
            f"Context:\n{context}\n\n"
            f"Question: {query}\n\n"
            f"Give a clear, friendly, and precise answer."
        )

    response = llm.invoke(prompt)
    return {"messages": [("ai", response.content.strip())]}


# 5. Define conditional router and compile cached StateGraph
def route_query(state: State) -> str:
    if state["query_type"] == "academic":
        return "academic_rag"
    if state["query_type"] == "fee":
        return "fee_rag"
    return "general"


@st.cache_resource(show_spinner=False)
def build_graph():
    graph = StateGraph(State)
    graph.add_node("classifier", classifier_node)
    graph.add_node("academic_rag", academic_rag_node)
    graph.add_node("fee_rag", fee_rag_node)
    graph.add_node("general", general_node)
    graph.add_node("response", response_node)

    graph.add_edge(START, "classifier")
    graph.add_conditional_edges("classifier", route_query)
    graph.add_edge("academic_rag", "response")
    graph.add_edge("fee_rag", "response")
    graph.add_edge("general", "response")
    graph.add_edge("response", END)

    return graph.compile()


app = build_graph()

# 6. Streamlit UI styling and header
st.markdown("""
<style>
.main-header {
    text-align: center;
    padding: 1rem 0 0.5rem 0;
}
.main-header h1 {
    font-size: 2.2rem;
    margin-bottom: 0.2rem;
}
.main-header p {
    color: #888;
    font-size: 0.95rem;
}
.stChatMessage {
    border-radius: 12px;
}
div[data-testid="stChatInput"] {
    border-radius: 12px;
}
.query-badge {
    display: inline-block;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 600;
    margin-bottom: 4px;
}
.badge-academic { background-color: #1f3a5f; color: #93c5fd; }
.badge-fee { background-color: #4a3110; color: #fcd34d; }
.badge-general { background-color: #1f4a2e; color: #86efac; }
</style>
""", unsafe_allow_html=True)

st.markdown("""
<div class="main-header">
    <h1>🎓 College Assistant</h1>
    <p>Ask me about academics, fees, or anything else campus-related</p>
</div>
""", unsafe_allow_html=True)

# 7. Sidebar programme selector and chat history
with st.sidebar:
    st.header("⚙️ Setup")
    programme_map = {"BCA": "BCA", "BBA": "BBA", "B.Com (H)": "B.Com (H)"}
    student_programme = st.selectbox("Select your programme", options=list(programme_map.keys()), index=0)

    st.markdown("---")
    st.caption(f"📌 Currently set as: **{student_programme}** student")

    if st.button("🗑️ Clear Chat", use_container_width=True):
        st.session_state.messages = []
        st.session_state.lc_messages = []
        st.rerun()

    st.markdown("---")
    st.caption("Routes queries to:")
    st.caption("📘 Academic Handbook (RAG)")
    st.caption("💰 Fee Structure (RAG)")
    st.caption("💬 General Knowledge")

if "messages" not in st.session_state:
    st.session_state.messages = []
if "lc_messages" not in st.session_state:
    st.session_state.lc_messages = []

for msg in st.session_state.messages:
    avatar = "🧑‍🎓" if msg["role"] == "user" else "🎓"
    with st.chat_message(msg["role"], avatar=avatar):
        if msg["role"] == "assistant" and msg.get("query_type"):
            badge_class = f"badge-{msg['query_type']}"
            st.markdown(
                f'<span class="query-badge {badge_class}">{msg["query_type"].upper()}</span>',
                unsafe_allow_html=True,
            )
        st.markdown(msg["content"])

user_query = st.chat_input("Type your question here...")

if user_query:
    st.session_state.messages.append({"role": "user", "content": user_query})
    with st.chat_message("user", avatar="🧑‍🎓"):
        st.markdown(user_query)

    st.session_state.lc_messages.append(("human", user_query))

    with st.chat_message("assistant", avatar="🎓"):
        with st.spinner("Thinking..."):
            result = app.invoke({
                "programme": student_programme,
                "messages": st.session_state.lc_messages,
            })

            ai_response = result["messages"][-1].content
            query_type = result.get("query_type", "general")

            badge_class = f"badge-{query_type}"
            st.markdown(
                f'<span class="query-badge {badge_class}">{query_type.upper()}</span>',
                unsafe_allow_html=True,
            )
            st.markdown(ai_response)

    st.session_state.lc_messages = result["messages"]
    st.session_state.messages.append({
        "role": "assistant",
        "content": ai_response,
        "query_type": query_type,
    })
