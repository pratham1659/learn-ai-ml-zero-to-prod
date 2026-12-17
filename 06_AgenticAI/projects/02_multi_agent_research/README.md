# 🔬 Multi-Agent Research System (`ResearchMind`)

> **Analogy — Newsroom Editorial Team:**  
> Instead of one person doing everything, four specialists collaborate in sequence:  
> 1. **Search Agent** finds the best live sources on the web.  
> 2. **Reader Agent** opens and scrapes the top URL for deep facts.  
> 3. **Writer Chain** drafts a structured, cited research report.  
> 4. **Critic Chain** scores the draft (`X/10`) and gives actionable feedback.

---

## 🏗️ System Architecture (Mermaid Flowchart)

```mermaid
flowchart LR
    U["User Topic"] --> S["1. Search Agent\n(web_search via Tavily)"]
    S -->|"Top URLs & Snippets"| R["2. Reader Agent\n(scrape_url via BeautifulSoup)"]
    S -->|"Search Summary"| W["3. Writer Chain\n(ChatGroq + StrOutputParser)"]
    R -->|"Full Page Content"| W
    W -->|"Draft Report"| C["4. Critic Chain\n(Score X/10 + Feedback)"]
    C -->|"Final Report + Review"| O["Terminal CLI (Rich Markdown)"]
```

---

## 🔄 Execution Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant P as Pipeline / Streamlit UI
    participant SA as Search Agent
    participant RA as Reader Agent
    participant WC as Writer Chain
    participant CC as Critic Chain

    User->>P: Enter Research Topic
    P->>SA: Find recent, reliable info
    SA-->>P: Top 5 URLs + Snippets (Tavily)
    P->>RA: Pick best URL & scrape full text
    RA-->>P: Cleaned article text (BeautifulSoup)
    P->>WC: Draft structured report from combined research
    WC-->>P: Report (Intro, Findings, Conclusion, Sources)
    P->>CC: Review & score report
    CC-->>User: Score (X/10), Strengths & Improvements
```

---

## 📦 ASCII Pipeline Design

```text
┌──────────────────────┐     ┌──────────────────────┐
│    1. Search Agent   │────▶│    2. Reader Agent   │
│  web_search (Tavily) │     │ scrape_url (BS4/HTTP)│
└──────────┬───────────┘     └──────────┬───────────┘
           │                            │
           └──────────────┬─────────────┘
                          ▼
           ┌──────────────────────────────┐
           │       3. Writer Chain        │
           │  ChatPromptTemplate | Groq   │
           └──────────────┬───────────────┘
                          ▼
           ┌──────────────────────────────┐
           │       4. Critic Chain        │
           │ Score X/10 + Strengths/Fixes │
           └──────────────────────────────┘
```

---

## 🧩 Components & Files

| File | Role | Key Components |
| :--- | :--- | :--- |
| `tools.py` | External tools | `@tool web_search` (Tavily) & `@tool scrape_url` (Requests + BeautifulSoup) |
| `agents.py` | Agents & LCEL chains | `build_search_agent()`, `build_reader_agent()`, `writer_chain`, `critic_chain` (`ChatGroq`) |
| `pipeline.py` | CLI orchestrator | `run_research_pipeline(topic)` — runs all 4 stages with Rich spinners & Markdown |
| `app.py` | Streamlit Web UI | Live Claude Code-style `st.status` progress (thinking -> processing -> completed) |

---

## 🚀 How to Run

Make sure `.env` in the project root contains `GROQ_API_KEY` and `TAVILY_API_KEY`.

### Option 1: Streamlit Web UI (`app.py`)
```bash
source venv/bin/activate
streamlit run 06_AgenticAI/projects/02_multi_agent_research/app.py
```

### Option 2: Terminal CLI (`pipeline.py`)
```bash
source venv/bin/activate
python 06_AgenticAI/projects/02_multi_agent_research/pipeline.py
```
