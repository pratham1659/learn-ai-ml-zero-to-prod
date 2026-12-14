"""Build a local Chroma Vector Database from deeplearning.pdf.

How to Run:
    source venv/bin/activate
    python 05_GenerativeAI/04_Rag_Implementation/05_final_projects/create_database.py
"""

import os
import shutil
import warnings
warnings.filterwarnings("ignore", category=DeprecationWarning)

from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

# 1. Load environment variables
load_dotenv()
DB_DIR = "05_GenerativeAI/04_Rag_Implementation/05_final_projects/chroma_db"

# 2. Load PDF and split into overlapping chunks
loader = PyPDFLoader("05_GenerativeAI/04_Rag_Implementation/01_document_loaders/iso27001.pdf")
docs = loader.load()

splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
chunks = splitter.split_documents(docs)

# 3. Reset old DB (avoid duplicate chunks) and save to ChromaDB
if os.path.exists(DB_DIR):
    shutil.rmtree(DB_DIR)

embedding_model = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embedding_model,
    persist_directory=DB_DIR
)

print("Vector database created with", len(chunks), "chunks!")
