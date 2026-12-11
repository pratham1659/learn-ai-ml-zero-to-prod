"""Build a local Chroma Vector Database from deeplearning.pdf.

How to Run:
    source venv/bin/activate
    python 05_GenerativeAI/projects/04_Rag_Implementation/create_database.py
"""

from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma

# 1. Load environment variables
load_dotenv()

# 2. Load PDF and split into overlapping chunks
loader = PyPDFLoader("document loaders/deeplearning.pdf")
docs = loader.load()

splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
chunks = splitter.split_documents(docs)

# 3. Create free local embeddings and save to ChromaDB
embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embeddings,
    persist_directory="05_GenerativeAI/projects/04_Rag_Implementation/chroma_db"
)

print("Vector database created with", len(chunks), "chunks!")
