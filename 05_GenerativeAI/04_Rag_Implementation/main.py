"""CLI RAG Chatbot using ChromaDB, HuggingFaceEmbeddings, and ChatGroq.

How to Run:
    source venv/bin/activate
    python 05_GenerativeAI/projects/04_Rag_Implementation/main.py
"""

from dotenv import load_dotenv
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate

# 1. Load API key and models
load_dotenv()

embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
vectorstore = Chroma(
    persist_directory="05_GenerativeAI/projects/04_Rag_Implementation/chroma_db",
    embedding_function=embeddings
)

retriever = vectorstore.as_retriever(
    search_type="mmr",
    search_kwargs={"k": 4, "fetch_k": 10, "lambda_mult": 0.5}
)

llm = ChatGroq(model="openai/gpt-oss-20b", temperature=0.3)

# 2. Prompt template
prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful AI assistant. Use ONLY the provided context to answer. If not found, say: 'I could not find the answer in the document.'"),
    ("human", "Context:\n{context}\n\nQuestion:\n{question}")
])


def ask_question(query: str) -> str:
    docs = retriever.invoke(query)
    context = "\n\n".join(doc.page_content for doc in docs)
    final_prompt = prompt.invoke({"context": context, "question": query})
    response = llm.invoke(final_prompt)
    return response.content


# 3. Interactive CLI loop
print("RAG system ready! Type 0 to exit.")
while True:
    query = input("You: ")
    if query == "0":
        break
    print("\nAI:", ask_question(query), "\n")
