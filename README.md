# 🚀 Learn AI/ML — Zero to Prod

[![Live App](https://img.shields.io/badge/Live_Website-learn--ai--ml--zero--to--prod.vercel.app-e8714f?style=for-the-badge&logo=vercel&logoColor=white)](https://learn-ai-ml-zero-to-prod.vercel.app/)
[![Tracks Live](https://img.shields.io/badge/Tracks_Live-15_%2F_15-2e9387?style=for-the-badge)](https://learn-ai-ml-zero-to-prod.vercel.app/)
[![Interactive Labs](https://img.shields.io/badge/Interactive_Simulators-48-e0a030?style=for-the-badge)](https://learn-ai-ml-zero-to-prod.vercel.app/)

An interactive, visual-first **15-track AI Engineering learning platform** taking you from Python & DSA fundamentals through SQL, FastAPI, Cloud, System Design, Math & Stats, Data Science, Machine Learning, Generative AI, Fine-Tuning, Agentic AI, MLOps, and Forward Deployed Engineering.

> 🌐 **Open the live interactive site:** [https://learn-ai-ml-zero-to-prod.vercel.app/](https://learn-ai-ml-zero-to-prod.vercel.app/)  
> Includes **48 interactive visualizers & simulators**, step-by-step animated SQL/LangGraph/Transformer stages, copy-ready full Python programs, and **1-click Open in Colab / View / Download `.ipynb`** links powered straight from this repository.

---

## 📚 15-Track Curriculum Status

| Track | Title | Level | Status | Highlights |
| :---: | :--- | :--- | :---: | :--- |
| **1** | **Python & DSA** | Beginner | **Live** | 14 modules · 57 lessons: Python Core, Collections, Time Complexity, Sorting Visualizer, 17 DSA Patterns (170 LeetCode links), OOP (+ 4-file project), Concurrency/GIL & Async/Git |
| **2** | **SQL & Databases** | Beginner | **Live** | 9 modules · 37 animated step-by-step SQL lessons |
| **3** | **FastAPI** | Beginner | **Live** | Routing, Pydantic validation, async/SSE streaming, auth, testing & LangServe serving |
| **4** | **Cloud & Containers** | Intermediate | **Live** | Docker, Kubernetes, GitHub Actions CI/CD & GPU basics |
| **5** | **System Design** | Intermediate | **Live** | Production GenAI architecture, scaling, caching & design rounds |
| **6** | **Math for AI/ML** | Beginner | **Live** | 7 modules · 28 visual pages: Probability, Distributions, Inference, Regression & Descriptive Statistics + 13 interactive simulators |
| **7** | **Data Science** | Beginner | **Live** | 3 modules · 15 pages: NumPy (+ Broadcast lab), Data Visualization (Matplotlib/Seaborn/Plotly) & Pandas |
| **8** | **Machine Learning** | Intermediate | **Live** | 2 modules · 10 pages: Foundations, 6-step EDA, Encoding/Scaling pipelines, Core Algorithms, CV, Gradient Descent lab & Model Serving |
| **9** | **Deep Learning** | Intermediate | **Live** | 2 modules · 18 pages: Transformer architecture, self-attention, Q/K/V math, multi-head attention, positional encoding, KV-cache & interactive explorers |
| **10** | **Prompt Engineering** | Intermediate | **Live** | Few-shot, structured outputs, caching, context engineering & regression tests |
| **11** | **Generative AI** | Intermediate | **Live** | LLM foundations, preprocessing, embeddings, RAG & advanced RAG, Runnables, LCEL chains & structured outputs |
| **12** | **Fine-Tuning & Serving** | Advanced | **Live** | LoRA/QLoRA, SFT, DPO, quantization & vLLM |
| **13** | **Agentic AI** | Advanced | **Live** | Tool calling bridge + interactive LangGraph track: StateGraph, schemas, routing, reducers, HITL & capstones |
| **14** | **MLOps & LLMOps** | Advanced | **Live** | Evals, guardrails pipeline, tracing, latency/cost control & safe rollouts |
| **15** | **Forward Deployed Engineer** | Final | **Live** | 6-week production capstone roadmap |

---

## 📂 Repository Overview

```text
learn-ai-ml-zero-to-prod/
├── course_repo/                # Interactive React + TypeScript + Vite web app (deployed on Vercel)
├── 01_PythonTutorial/          # Companion Python, DSA, Sorting, OOP & Concurrency notebooks
├── 02_DataScience/             # Statistics, NumPy, Visualization & Pandas notebooks + datasets
├── 03_MachineLearning/         # EDA, regression, classification & serving notebooks
├── 04_DeepLearning/            # Deep learning track (upcoming)
├── 05_GenerativeAI/            # NLP, embeddings, RAG, Runnables, LangChain & GenAI projects
├── 06_AgenticAI/               # Agentic AI, LangGraph, LangSmith & multi-agent projects
└── .github/workflows/ci.yml    # GitHub Actions CI (Build & Typecheck on every PR)
```

---

## 🚀 Quick Local Setup

### Run the Interactive Web App (`course_repo/`)

```bash
cd course_repo
npm install
npm run dev
```

### Run the Companion Python Notebooks

```bash
python3 -m venv venv
source venv/bin/activate
uv pip install -r requirements.txt
```

*(If `venv` is not activated: `./venv/bin/uv pip install --python ./venv/bin/python -r requirements.txt`)*

---

## 🛠️ Tech Stack

- **Web App:** React 18, TypeScript, Vite, zero-dependency syntax highlighters, Vercel
- **Python & Data:** Python 3.11+, `venv`, `uv`, NumPy, Pandas, Scikit-Learn, Matplotlib, Seaborn, Plotly
- **GenAI & Agents:** LangChain, LangGraph, `ChatGroq`, HuggingFace Embeddings, ChromaDB, FAISS, Annoy, Tavily, Streamlit

---

## 👤 Author

**Pratham Kumar** — [GitHub (@pratham1659)](https://github.com/pratham1659) · [Live Site](https://learn-ai-ml-zero-to-prod.vercel.app/)
