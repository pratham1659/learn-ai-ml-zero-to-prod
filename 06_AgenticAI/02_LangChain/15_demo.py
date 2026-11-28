"""PDF Chat RAG Project using LangChain, ChromaDB, FastEmbed & Groq.

Pipeline Steps:
  1. Upload/Load PDF & split into overlapping text chunks (PyPDFLoader + RecursiveCharacterTextSplitter)
  2. Convert chunks into dense vectors using FastEmbedEmbeddings
  3. Store vectors in a persistent Chroma Vector DB for semantic search
  4. Connect the Vector DB Knowledge Base to ChatGroq via LCEL
  5. Chat interactively with your PDF in the terminal

How to Run in Terminal:
  source venv/bin/activate
  python 06_AgenticAI/02_LangChain/14_langchain_project.py
"""

import os
import warnings
from pathlib import Path

warnings.filterwarnings("ignore", category=DeprecationWarning)

from dotenv import find_dotenv, load_dotenv
from langchain_chroma import Chroma
from langchain_community.document_loaders import PyPDFLoader
from langchain_community.embeddings import FastEmbedEmbeddings
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_groq import ChatGroq
from langchain_text_splitters import RecursiveCharacterTextSplitter
from pydantic import BaseModel, Field

_ = load_dotenv(find_dotenv())


class PdfChatConfig(BaseModel):
    pdf_path: Path
    persist_dir: Path = Path(__file__).parent / "data" / "chroma_pdf_kb"
    chunk_size: int = Field(default=800, gt=100)
    chunk_overlap: int = Field(default=150, ge=0)
    top_k: int = Field(default=3, ge=1)


class ChatQuery(BaseModel):
    question: str = Field(min_length=1)


def load_and_chunk_pdf(config: PdfChatConfig):
    """Step 1: Extract text from PDF and split into chunks."""
    loader = PyPDFLoader(str(config.pdf_path))
    pages = loader.load()
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=config.chunk_size,
        chunk_overlap=config.chunk_overlap,
    )
    chunks = splitter.split_documents(pages)
    print(f"[Step 1] Loaded {len(pages)} pages -> Created {len(chunks)} chunks.")
    return chunks


def build_vector_kb(chunks, config: PdfChatConfig):
    """Steps 2 & 3: Embed chunks and store in persistent Chroma Vector DB."""
    embeddings = FastEmbedEmbeddings()
    vector_db = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory=str(config.persist_dir),
    )
    print(f"[Step 2-3] Stored {len(chunks)} vectors in Chroma DB ({config.persist_dir.name}).")
    return vector_db.as_retriever(search_kwargs={"k": config.top_k})


def build_rag_chain(retriever):
    """Step 4: Connect Knowledge Base retriever to ChatGroq LLM via LCEL."""
    llm = ChatGroq(
        model="openai/gpt-oss-20b",
        reasoning_effort="low",
        api_key=os.environ.get("GROQ_API_KEY"),
    )
    prompt = ChatPromptTemplate.from_template(
        "Answer the question concisely based only on the PDF context below.\n\n"
        "Context:\n{context}\n\n"
        "Question: {question}\n"
        "Answer:"
    )

    def format_docs(docs):
        return "\n\n".join(doc.page_content for doc in docs)

    return (
        {"context": retriever | format_docs, "question": RunnablePassthrough()}
        | prompt
        | llm
        | StrOutputParser()
    )


def ask_pdf(chain, query: ChatQuery) -> str:
    """Step 5: Run semantic search in Vector DB and answer via LLM."""
    return chain.invoke(query.question).strip()


def main():
    default_pdf = Path(__file__).parent / "data" / "devops_handbook.pdf"
    user_path = input(f"Enter PDF path [default: {default_pdf.name}]: ").strip()
    pdf_path = Path(user_path) if user_path else default_pdf

    if not pdf_path.exists():
        raise FileNotFoundError(f"PDF not found: {pdf_path}")

    config = PdfChatConfig(pdf_path=pdf_path)
    chunks = load_and_chunk_pdf(config)
    retriever = build_vector_kb(chunks, config)
    rag_chain = build_rag_chain(retriever)
    print("[Step 4] Knowledge Base connected to ChatGroq! Type 'exit' to quit.\n")

    while True:
        raw_q = input("Ask PDF > ").strip()
        if raw_q.lower() in {"exit", "quit", "q"}:
            print("Goodbye!")
            break
        if not raw_q:
            continue
        answer = ask_pdf(rag_chain, ChatQuery(question=raw_q))
        print(f"\nAnswer:\n{answer}\n")


if __name__ == "__main__":
    main()
