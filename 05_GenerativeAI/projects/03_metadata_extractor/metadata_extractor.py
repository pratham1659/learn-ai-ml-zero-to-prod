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
Raw Paragraph ──▶ ChatPromptTemplate ──▶ ChatGroq ──▶ PydanticOutputParser (Movie) ──▶ JSON / DB
                  (+ format_instructions)
```

## Implementation Modes
| Version | Interface | Best For |
| :--- | :--- | :--- |
| **CLI (`core.py`)** | Terminal `input()` | Quick testing & batch script prototyping |
| **Web UI (`UICore.py`)** | Streamlit (`st.json`) | Interactive demo & live metadata inspection |



Task 1 Movie:
"Paragraph:
Interstellar is a visually stunning science fiction epic directed by Christopher Nolan.
Released in 2014, the film stars Matthew McConaughey, Anne Hathaway, Jessica Chastain,
and Michael Caine. The story revolves around a group of astronauts who travel through a
wormhole near Saturn in search of a new home for humanity as Earth faces environmental
collapse. The movie was widely appreciated for its emotional depth, scientific accuracy, and
Hans Zimmer's powerful soundtrack. It holds a rating of 8.6 on IMDb and is often considered
one of the greatest sci-fi films of the 21st century."

Task 2 Movie:
"Paragraph:
The Dark Knight, released in 2008, is a superhero crime thriller directed by Christopher
Nolan and produced by Warner Bros. The film features Christian Bale as Batman alongside
Heath Ledger, Aaron Eckhart, and Gary Oldman. The plot focuses on Batman's battle against
the chaotic criminal mastermind known as the Joker, whose actions plunge Gotham City
into anarchy. Heath Ledger's performance earned widespread acclaim and a posthumous
Academy Award. The film currently holds an IMDb rating of 9.0 and is praised for its intense
storytelling and grounded realism."


Task 3 Movie:
"Paragraph:
3 Idiots is a 2009 Indian coming-of-age comedy-drama directed by Rajkumar Hirani. The
film stars Aamir Khan, R. Madhavan, Sharman Joshi, Kareena Kapoor, and Boman Irani. Set in
an engineering college, the story explores themes of friendship, academic pressure, and
following one's passion rather than societal expectations. The movie became one of the
highest-grossing Indian films of its time and received immense praise for its humor and
emotional depth. It has a rating of 8.4 on IMDb and remains a cultural favorite across
generations."


How to Run (Streamlit Web UI):
    source venv/bin/activate
    streamlit run 05_GenerativeAI/projects/03_metadata_extractor/metadata_extractor.py
"""

import streamlit as st
from dotenv import load_dotenv
from pydantic import BaseModel
from typing import List, Optional
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import PydanticOutputParser
from langchain_groq import ChatGroq

# 1. Load API key and model
load_dotenv()
model = ChatGroq(model="openai/gpt-oss-20b", temperature=0.3)


# 2. Define the Movie output format
class Movie(BaseModel):
    title: str
    release_year: Optional[int] = None
    genre: List[str]
    director: Optional[str] = None
    cast: List[str]
    rating: Optional[float] = None
    summary: str


parser = PydanticOutputParser(pydantic_object=Movie)

prompt = ChatPromptTemplate.from_messages([
    ("system", "Extract movie information from the paragraph.\n{format_instructions}"),
    ("human", "{paragraph}")
])


def extract_movie(paragraph: str):
    final_prompt = prompt.invoke({
        "paragraph": paragraph,
        "format_instructions": parser.get_format_instructions()
    })
    response = model.invoke(final_prompt)
    movie_data = parser.parse(response.content)
    return response.content, movie_data


# 3. Simple Streamlit UI
st.set_page_config(page_title="Movie Info Extractor", layout="centered")
st.title("🎬 Movie Information Extractor")
st.write("Paste a movie paragraph below to get structured JSON metadata.")

paragraph = st.text_area("Enter Movie Paragraph", height=200)

if st.button("Extract Data"):
    if not paragraph.strip():
        st.warning("Please enter a paragraph first.")
    else:
        with st.spinner("Extracting movie details..."):
            raw_json, movie_data = extract_movie(paragraph)
        st.subheader("Raw JSON Output")
        st.code(raw_json, language="json")
        st.subheader("Structured Output")
        st.json(movie_data.model_dump())
        st.success("Extraction completed!")
