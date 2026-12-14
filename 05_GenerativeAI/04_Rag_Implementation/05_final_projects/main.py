"""CLI RAG Chatbot using ChromaDB, HuggingFaceEmbeddings, and ChatGroq.

How to Run:
    source venv/bin/activate
    python 05_GenerativeAI/04_Rag_Implementation/05_final_projects/main.py
"""

from dotenv import load_dotenv
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate

# 1. Load API key and models
load_dotenv()

embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
vectorstore = Chroma(
    persist_directory="05_GenerativeAI/04_Rag_Implementation/05_final_projects/chroma_db",
    embedding_function=embeddings
)

retriever = vectorstore.as_retriever(
    search_type="mmr",
    search_kwargs={"k": 6, "fetch_k": 20, "lambda_mult": 0.5}
)

llm = ChatGroq(
    model="openai/gpt-oss-20b",
    temperature=0.3,
    max_tokens=1024,
    reasoning_effort="low"
)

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


SAMPLE_QUESTIONS = [
    "What is the main purpose of ISO/IEC 27001?",
    "What are the key requirements for an information security risk assessment?",
    "How should an organization handle information security risk treatment?",
    "What are top management's leadership responsibilities for the ISMS?",
    "What is required for internal audits and management reviews?",
    "What is the capital of France?",  # Guardrail test (out-of-scope)
]

# 3. Interactive CLI loop
print("RAG system ready! Try these sample ISO 27001 questions (type 0 to exit):\n")
for i, q in enumerate(SAMPLE_QUESTIONS, start=1):
    print(f"  {i}. {q}")
print()

while True:
    query = input("You: ")
    if query == "0":
        break
    print("\nAI:", ask_question(query), "\n")
