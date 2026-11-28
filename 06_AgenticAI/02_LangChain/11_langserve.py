"""LangServe Server Demo (FastAPI + ChatGroq).

What is LangServe?
  LangServe wraps any LCEL Runnable into a FastAPI REST API,
  automatically exposing /invoke, /stream, /batch, /docs, and /playground.

How to Start the Server:
  1. Activate the virtual environment (from project root):
     source venv/bin/activate

  2. Run this file:
     python 06_AgenticAI/02_LangChain/11_langserve.py

  3. Open in your browser:
     http://localhost:8000/docs
     http://localhost:8000/chain/playground/
"""

import os
import warnings
import uvicorn
from dotenv import find_dotenv, load_dotenv
from fastapi import FastAPI
from fastapi.responses import RedirectResponse, Response
from langchain_core._api import LangChainDeprecationWarning
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq
from langserve import add_routes

warnings.filterwarnings("ignore", category=LangChainDeprecationWarning)
warnings.filterwarnings("ignore", category=DeprecationWarning)

_ = load_dotenv(find_dotenv())
groq_api_key = os.environ.get("GROQ_API_KEY")


def build_translator_chain():
    llm = ChatGroq(model="openai/gpt-oss-20b", reasoning_effort="low", api_key=groq_api_key)
    prompt = ChatPromptTemplate.from_messages([
        ("system", "Translate the following into {language}:"),
        ("user", "{text}"),
    ])
    return prompt | llm | StrOutputParser()


app = FastAPI(
    title="simpleTranslator",
    version="1.0",
    description="A simple API server using LangChain's Runnable interfaces",
)
add_routes(app, build_translator_chain(), path="/chain")


@app.get("/", include_in_schema=False)
async def redirect_root():
    return RedirectResponse(url="/chain/playground/")


@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    return Response(status_code=204)


if __name__ == "__main__":
    uvicorn.run(app, host="localhost", port=8000)
