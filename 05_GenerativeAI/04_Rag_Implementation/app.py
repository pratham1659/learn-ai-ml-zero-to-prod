"""Streamlit RAG Book Assistant using ChromaDB, HuggingFaceEmbeddings, and ChatGroq.

How to Run:
    source venv/bin/activate
    streamlit run 05_GenerativeAI/projects/04_Rag_Implementation/app.py
"""

import os
import tempfile
import streamlit as st
from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate

# 1. Load environment and models
load_dotenv()
DB_DIR = "05_GenerativeAI/projects/04_Rag_Implementation/chroma_db"
embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.3)

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful AI assistant. Use ONLY the provided context to answer. If not found, say: 'I could not find the answer in the document.'"),
    ("human", "Context:\n{context}\n\nQuestion:\n{question}")
])


def build_vector_db(file_path: str):
    loader = PyPDFLoader(file_path)
    docs = loader.load()
    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    chunks = splitter.split_documents(docs)
    Chroma.from_documents(documents=chunks, embedding=embeddings, persist_directory=DB_DIR)


def answer_question(query: str) -> str:
    vectorstore = Chroma(persist_directory=DB_DIR, embedding_function=embeddings)
    retriever = vectorstore.as_retriever(
        search_type="mmr",
        search_kwargs={"k": 4, "fetch_k": 10, "lambda_mult": 0.5}
    )
    docs = retriever.invoke(query)
    context = "\n\n".join(doc.page_content for doc in docs)
    final_prompt = prompt.invoke({"context": context, "question": query})
    return llm.invoke(final_prompt).content


# 2. Simple Streamlit UI
st.set_page_config(page_title="RAG Book Assistant")
st.title("📚 RAG Book Assistant")
st.write("Upload a PDF and ask questions from the document.")

uploaded_file = st.file_uploader("Upload a PDF book", type="pdf")

if uploaded_file:
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp_file:
        tmp_file.write(uploaded_file.read())
        file_path = tmp_file.name

    st.success("PDF uploaded!")
    if st.button("Create Vector Database"):
        with st.spinner("Building vector database..."):
            build_vector_db(file_path)
        st.success("Vector database created!")

if os.path.exists(DB_DIR):
    st.divider()
    st.subheader("Ask Questions From the Book")
    query = st.text_input("Enter your question")
    if query:
        with st.spinner("Thinking..."):
            answer = answer_question(query)
        st.write("### AI Answer")
        st.write(answer)
