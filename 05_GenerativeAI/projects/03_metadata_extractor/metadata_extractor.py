"""
# 🎬 Movie Metadata Extractor

## 📋 Problem Statement
**CineSage Analytics** is a media intelligence company that helps streaming platforms and production houses organize and analyze large volumes of movie data.

Every day, the company receives unstructured text from multiple sources:
* Movie descriptions
* Press releases
* Blog articles
* Review summaries
* Multi-source metadata

**The Challenge:**  
Incoming data arrives as messy, unstructured long paragraphs, while streaming platforms require clean, structured movie metadata. Extracting this manually is time-consuming, expensive, error-prone, and difficult to scale.

**Objective:**  
Build **CineSage**, an AI-powered tool that takes a raw paragraph about a movie, extracts structured metadata (`title`, `release_year`, `genre`, `director`, `cast`, `rating`, `summary`), generates a clean summary, returns validated **JSON**, and prepares it for database storage.

---

> **Analogy — Airport Customs Form:**  
> Instead of letting messy paragraphs walk straight into your database, `PydanticOutputParser` hands the LLM a strict form (`Movie` schema) and validates every field before returning structured JSON.

## Pipeline Architecture
```text
Raw Paragraph ──▶ ChatPromptTemplate ──▶ ChatMistralAI ──▶ PydanticOutputParser (Movie) ──▶ JSON / DB
                  (+ format_instructions)
```

## Implementation Modes
| Version | Interface | Best For |
| :--- | :--- | :--- |
| **CLI (`core.py`)** | Terminal `input()` | Quick testing & batch script prototyping |
| **Web UI (`UICore.py`)** | Streamlit (`st.json`) | Interactive demo & live metadata inspection |

How to Run (Streamlit Web UI):
    source venv/bin/activate
    streamlit run 05_GenerativeAI/projects/03_metadata_extractor/metadata_extractor.py
"""

import streamlit as st
from dotenv import load_dotenv
from langchain_core.prompts import ChatPromptTemplate
from pydantic import BaseModel
from typing import List, Optional
from langchain_core.output_parsers import PydanticOutputParser
from langchain_mistralai import ChatMistralAI

# -------------------- Setup --------------------
load_dotenv()

@st.cache_resource
def get_model():
    return ChatMistralAI(model="mistral-small-2506")

model = get_model()

# -------------------- Schema --------------------
class Movie(BaseModel):
    title: str
    release_year: Optional[int]
    genre: List[str]
    director: Optional[str]
    cast: List[str]
    rating: Optional[float]
    summary: str

parser = PydanticOutputParser(pydantic_object=Movie)

prompt = ChatPromptTemplate.from_messages([
    ("system", """
Extract movie information from the paragraph.
{format_instructions}
"""),
    ("human", "{paragraph}")
])

# -------------------- UI --------------------
st.set_page_config(page_title="🎬 Movie Info Extractor", layout="centered")

st.title("🎬 Movie Information Extractor")
st.write("Paste any movie description and AI will convert it into structured data.")

paragraph = st.text_area("Enter Movie Paragraph", height=200)

if st.button("Extract Data"):
    if not paragraph.strip():
        st.warning("Please enter a paragraph first.")
    else:
        with st.spinner("Analyzing movie..."):
            try:
                final_prompt = prompt.invoke({
                    "paragraph": paragraph,
                    "format_instructions": parser.get_format_instructions()
                })

                response = model.invoke(final_prompt)

                st.subheader("Raw Model Output")
                st.code(response.content, language="json")

                movie_data = parser.parse(response.content)

                st.subheader("Structured Output")
                st.json(movie_data.dict())

                st.success("Extraction Completed Successfully!")

            except Exception as e:
                st.error("Failed to parse response. Model did not follow schema.")
                st.exception(e)
