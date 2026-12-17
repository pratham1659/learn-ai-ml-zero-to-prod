# 🐍 Python, DSA, Machine Learning & Generative AI

A clean, beginner-friendly learning repository covering **Python & DSA**, **Data Science**, **Machine Learning**, **Generative AI (RAG, Runnables, Tools, Agents)**, and **Agentic AI (LangChain & LangGraph)**.

---

## 📂 Folder Overview

```text
DSA-In-Python-GenAI/
├── 01_PythonTutorial/          # Python basics, DSA patterns, sorting, OOP, file handling
├── 02_DataScience/             # Statistics, NumPy, Matplotlib/Seaborn/Plotly, Pandas
├── 03_MachineLearning/         # ML intro, EDA guide & end-to-end projects (Heart, Insurance)
├── 04_DeepLearning/            # Neural networks & deep learning (in progress)
├── 05_GenerativeAI/            # Intro, NLP, Embeddings, RAG, Runnables, Tools & Agents
│   ├── 01_Generative_Intro/    # Research papers (LSTM, GRU, Transformer), LLMs & PDFs
│   ├── 02_Data_Preprocessing/  # Text cleaning, tokenization, stemming & lemmatization
│   ├── 03_Data_Representation/ # BoW, TF-IDF, Word2Vec & text classification
│   ├── 04_Rag_Implementation/  # Loaders, Embeddings, Chroma/FAISS/Annoy, Retrievers & RAG apps
│   ├── 05_Runnables_Tools_Agents/ # LCEL Runnables, @tool & Tavily search, City Agent
│   ├── 06_LangChain_and_LCEL/  # LangChain (01–13), Prompts, RAG, Memory, LCEL & LangServe
│   └── projects/               # 01_chatmodels, 02_metadata_extractor, weather_agent
└── 06_AgenticAI/               # Agentic AI intro, Ecosystem, LangGraph & LangSmith
```

---

## 🚀 Quick Setup (`python`, `venv`, `uv`, `requirements.txt`)

```bash
# 1. Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# 2. Install all packages using uv
uv pip install -r requirements.txt
```

*(If `venv` is not activated, run: `./venv/bin/uv pip install --python ./venv/bin/python -r requirements.txt`)*

---

## 📚 What You Will Learn

| Track | Folder | Key Topics |
| :--- | :--- | :--- |
| **1. Python & DSA** | `01_PythonTutorial/` | Variables, loops, functions, OOP, patterns, sorting, exceptions |
| **2. Data Science** | `02_DataScience/` | Statistics, probability, NumPy, Pandas, Seaborn, Plotly, IPL Capstone |
| **3. Machine Learning** | `03_MachineLearning/` | ML lifecycle, 6-step EDA, Heart Disease & Insurance prediction projects |
| **4. Deep Learning** | `04_DeepLearning/` | ANNs, CNNs, RNNs *(in progress)* |
| **5. Generative AI** | `05_GenerativeAI/` | Research papers, NLP, RAG (`Chroma`, `FAISS`, `Annoy`), Runnables, Tools & LangChain |
| **6. Agentic AI** | `06_AgenticAI/` | Agentic AI intro, Tavily tools, LangGraph agents & LangSmith |

---

## 🔥 Projects Included

| Project | Location | What It Does |
| :--- | :--- | :--- |
| **RAG Book Assistant** | `05_GenerativeAI/04_Rag_Implementation/05_final_projects/` | CLI (`main.py`) & Streamlit (`RAG_UI.py`) PDF Q&A with ChromaDB, `ChatGroq` & duplicate-book detection |
| **City Assistant Agent** | `06_AgenticAI/projects/01_city_agent/` | Weather + Tavily News CLI & notebook agent (`city_agent.py`, `city_agent.ipynb`) |
| **Multi-Agent Research System** | `06_AgenticAI/projects/02_multi_agent_research/` | 4-stage Search, Reader, Writer & Critic CLI research pipeline (`pipeline.py`) |
| **AI Video Assistant** | `06_AgenticAI/projects/03_ai_video_assistant/` | Transcribes, summarizes, extracts action items & enables RAG Q&A on videos (`app.py`, `main.py`) |
| **Mood AI Chatbot** | `05_GenerativeAI/projects/01_chatmodels/chatbot_ui.py` | Streamlit chatbot with personality modes (`ChatGroq`) |
| **Movie Metadata Extractor** | `05_GenerativeAI/projects/02_metadata_extractor/metadata_extractor.py` | Extracts messy movie paragraphs into validated JSON (`PydanticOutputParser`) |
| **PDF Viva Q&A Generator** | `05_GenerativeAI/06_LangChain_and_LCEL/04_viva_project/01_langchain_project.ipynb` | Generates viva questions & answers from PDFs using FAISS & `ChatGroq` |
| **ML & Data Capstone Projects** | `03_MachineLearning/project/` & `02_DataScience/03_DataVisualization/` | Heart Disease prediction, Insurance Cost regression & IPL Data Analysis |

---

## 🛠️ Core Stack

- **Language & Env:** Python 3.11+, `venv`, `uv`
- **Data & ML:** NumPy, Pandas, Scikit-Learn, Matplotlib, Seaborn, Plotly
- **GenAI & Agents:** LangChain, LangGraph, `ChatGroq`, HuggingFace Embeddings, ChromaDB, FAISS, Annoy, Tavily, Streamlit

---

## 👤 Author

**Pratham Kumar** — [GitHub (@pratham1659)](https://github.com/pratham1659)
