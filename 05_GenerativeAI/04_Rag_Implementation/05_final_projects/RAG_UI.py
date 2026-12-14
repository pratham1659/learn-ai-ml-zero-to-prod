"""Streamlit RAG Book Assistant using ChromaDB, HuggingFaceEmbeddings, and ChatGroq.

Features:
    - Pick an existing PDF from 01_document_loaders/ or upload a new PDF.
    - Switch/replace the active book or add multiple books to ChromaDB.
    - Detects duplicate books even if uploaded with a different filename (via SHA-256 content hash).

How to Run:
    source venv/bin/activate
    streamlit run 05_GenerativeAI/04_Rag_Implementation/05_final_projects/app.py
"""

import hashlib
import os
import shutil
import tempfile
import warnings
warnings.filterwarnings("ignore", category=DeprecationWarning)

import streamlit as st
from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate

# 1. Load environment and models
load_dotenv()
DB_DIR = "05_GenerativeAI/04_Rag_Implementation/05_final_projects/chroma_db"
DOCS_DIR = "05_GenerativeAI/04_Rag_Implementation/01_document_loaders"

embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
llm = ChatGroq(
    model="openai/gpt-oss-20b",
    temperature=0.3,
    max_tokens=1024,
    reasoning_effort="low"
)

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful AI assistant. Use ONLY the provided context to answer. If not found, say: 'I could not find the answer in the document.'"),
    ("human", "Context:\n{context}\n\nQuestion:\n{question}")
])


def get_file_hash(file_bytes: bytes) -> str:
    return hashlib.sha256(file_bytes).hexdigest()


def is_duplicate_book(file_hash: str):
    if not os.path.exists(DB_DIR):
        return None
    vectorstore = Chroma(persist_directory=DB_DIR, embedding_function=embeddings)
    existing = vectorstore.get(where={"file_hash": file_hash}, limit=1)
    if existing["ids"]:
        return existing["metadatas"][0].get("book_name", "another file")
    return None


def index_pdf(file_path: str, file_hash: str, book_name: str, replace_db: bool = False) -> int:
    if replace_db and os.path.exists(DB_DIR):
        shutil.rmtree(DB_DIR)

    loader = PyPDFLoader(file_path)
    docs = loader.load()
    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    chunks = splitter.split_documents(docs)

    for chunk in chunks:
        chunk.metadata["file_hash"] = file_hash
        chunk.metadata["book_name"] = book_name

    Chroma.from_documents(documents=chunks, embedding=embeddings, persist_directory=DB_DIR)
    return len(chunks)


def answer_question(query: str):
    vectorstore = Chroma(persist_directory=DB_DIR, embedding_function=embeddings)
    retriever = vectorstore.as_retriever(
        search_type="mmr",
        search_kwargs={"k": 6, "fetch_k": 20, "lambda_mult": 0.5}
    )
    docs = retriever.invoke(query)
    context = "\n\n".join(doc.page_content for doc in docs)
    final_prompt = prompt.invoke({"context": context, "question": query})
    answer = llm.invoke(final_prompt).content
    sources = sorted({doc.metadata.get("book_name", doc.metadata.get("source", "Unknown")) for doc in docs})
    return answer, sources


# 2. Streamlit UI
st.set_page_config(page_title="RAG Book Assistant", page_icon="📚", layout="centered")
st.title("📚 RAG Book Assistant")
st.write("Choose a built-in PDF or upload your own to ask questions.")

with st.sidebar:
    st.header("📂 Document Source")
    source_mode = st.radio("Choose input:", ["Upload PDF", "Pick Existing PDF"])
    replace_db = st.checkbox("Replace existing database (switch book)", value=True)

    file_bytes = None
    book_name = None

    if source_mode == "Upload PDF":
        uploaded_file = st.file_uploader("Upload a PDF", type="pdf")
        if uploaded_file:
            file_bytes = uploaded_file.read()
            book_name = uploaded_file.name
    else:
        pdf_files = sorted(f for f in os.listdir(DOCS_DIR) if f.endswith(".pdf"))
        selected_pdf = st.selectbox("Select a PDF:", pdf_files)
        if selected_pdf:
            book_name = selected_pdf
            with open(os.path.join(DOCS_DIR, selected_pdf), "rb") as f:
                file_bytes = f.read()

    if file_bytes and st.button("Build / Add to Vector DB"):
        file_hash = get_file_hash(file_bytes)
        duplicate_name = None if replace_db else is_duplicate_book(file_hash)

        if duplicate_name:
            st.warning(f"Duplicate skipped! Same content already indexed as '{duplicate_name}'.")
        else:
            with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
                tmp.write(file_bytes)
                tmp_path = tmp.name
            with st.spinner(f"Indexing {book_name}..."):
                count = index_pdf(tmp_path, file_hash, book_name, replace_db=replace_db)
            os.remove(tmp_path)
            st.success(f"Indexed '{book_name}' ({count} chunks)!")

    if os.path.exists(DB_DIR):
        st.divider()
        if st.button("🗑️ Clear Vector DB"):
            shutil.rmtree(DB_DIR)
            st.success("Database cleared!")
            st.rerun()

# 3. Question & Answer section
if os.path.exists(DB_DIR):
    st.subheader("💬 Ask Questions From Your Document")
    query = st.text_input("Enter your question:")
    if query:
        with st.spinner("Searching and generating answer..."):
            answer, sources = answer_question(query)
        st.write("### AI Answer")
        st.write(answer)
        st.caption(f"Sources: {', '.join(sources)}")
else:
    st.info("Select or upload a PDF in the sidebar and click 'Build / Add to Vector DB' to start.")
