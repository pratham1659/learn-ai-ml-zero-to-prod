"""Conditional RAG College Assistant (CLI with Rich Console, Markdown & Persistent ChromaDB).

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
    python 06_AgenticAI/projects/05_college_rag_assistant/Conditional_workflow.py
"""

import logging
import os
import warnings
from typing import Annotated, TypedDict

warnings.filterwarnings("ignore", category=DeprecationWarning)
os.environ["HF_HUB_DISABLE_PROGRESS_BARS"] = "1"
os.environ["TRANSFORMERS_NO_ADVISORY_WARNINGS"] = "1"
os.environ["TOKENIZERS_PARALLELISM"] = "false"
os.environ["TQDM_DISABLE"] = "1"
logging.getLogger("sentence_transformers").setLevel(logging.ERROR)
logging.getLogger("transformers").setLevel(logging.ERROR)

from dotenv import load_dotenv
from langchain_chroma import Chroma
from langchain_community.document_loaders import PyPDFLoader
from langchain_groq import ChatGroq
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langgraph.graph import END, START, StateGraph
from langgraph.graph.message import add_messages
from rich.console import Console
from rich.markdown import Markdown

# 1. Load environment variables and initialize Rich console
load_dotenv()
console = Console()


# 2. Load existing ChromaDB collections or build them once from PDFs
def load_resources():
    embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
    base_dir = os.path.dirname(os.path.abspath(__file__))
    chroma_dir = os.path.join(base_dir, "chroma_db")

    def build_retriever(pdf_path: str, collection_name: str):
        vectorstore = Chroma(
            collection_name=collection_name,
            embedding_function=embeddings,
            persist_directory=chroma_dir,
        )
        if vectorstore._collection.count() == 0:
            loader = PyPDFLoader(pdf_path)
            document = loader.load()
            splitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100)
            chunks = splitter.split_documents(document)
            vectorstore.add_documents(chunks)
            status = f"created ({len(chunks)} chunks)"
        else:
            status = f"loaded existing ({vectorstore._collection.count()} chunks)"
        return vectorstore.as_retriever(search_kwargs={"k": 4}), status

    academic_retriever, academic_status = build_retriever(
        os.path.join(base_dir, "academics_handbook.pdf"), "academics_handbook"
    )
    fee_retriever, fee_status = build_retriever(
        os.path.join(base_dir, "fee_structure.pdf"), "fee_structure"
    )
    llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.4)

    return academic_retriever, fee_retriever, llm, academic_status, fee_status


with console.status("[bold green]Loading chroma_db...", spinner="dots"):
    academic_retriever, fee_retriever, llm, academic_status, fee_status = load_resources()

console.print(f"[green]✓ chroma_db ready:[/green] academics={academic_status} | fee={fee_status}")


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
    docs = academic_retriever.invoke(query)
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


# 5. Define conditional router and compile StateGraph
def route_query(state: State) -> str:
    if state["query_type"] == "academic":
        return "academic_rag"
    if state["query_type"] == "fee":
        return "fee_rag"
    return "general"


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

app = graph.compile()

# 6. Run the interactive terminal chat loop
if __name__ == "__main__":
    console.print("\n[bold cyan]College Assistant[/bold cyan] (type 'exit' or 'quit' to stop)\n")
    console.print("Select your programme:")
    console.print("  [bold]1.[/bold] BCA")
    console.print("  [bold]2.[/bold] BBA")
    console.print("  [bold]3.[/bold] B.Com (H)")

    choice = console.input("\n[bold]Enter 1, 2 or 3:[/bold] ").strip()
    programme_map = {"1": "BCA", "2": "BBA", "3": "B.Com (H)"}
    student_programme = programme_map.get(choice, "BCA")

    console.print(f"\n[green]✓ Great! You're set as a {student_programme} student.[/green]\n")

    badge_colors = {"academic": "blue", "fee": "yellow", "general": "green"}
    lc_messages = []

    while True:
        user_query = console.input("[bold cyan]You:[/bold cyan] ").strip()
        if not user_query:
            continue
        if user_query.lower() in {"exit", "quit"}:
            console.print("[dim]Goodbye![/dim]")
            break

        lc_messages.append(("human", user_query))

        with console.status("[bold green]Thinking...", spinner="dots"):
            result = app.invoke({
                "programme": student_programme,
                "messages": lc_messages,
            })

        lc_messages = result["messages"]
        query_type = result.get("query_type", "general")
        ai_response = result["messages"][-1].content
        color = badge_colors.get(query_type, "white")

        console.print(f"\n[bold {color}][{query_type.upper()}][/bold {color}] [bold magenta]Assistant:[/bold magenta]")
        console.print(Markdown(ai_response))
        console.print()
