# Learn AI/ML — Zero to Prod (Interactive Web App)

> 🌐 **Live Website:** [https://learn-ai-ml-zero-to-prod.vercel.app/](https://learn-ai-ml-zero-to-prod.vercel.app/)

Visual, step-by-step interactive AI Engineering platform featuring **all 15 of 15 live tracks**, **48 interactive simulators & visualizers**, tabbed full runnable Python programs, and **1-click Open in Colab / View / Download `.ipynb`** companion notebook links sourced straight from GitHub. Styled in a warm editorial parchment theme (light & dark mode).

## Tracks (`v1.0`)

| Track | Course | Level | Status | Highlights |
| :---: | --- | --- | :---: | --- |
| 1 | **Python & DSA** | Beginner | **Live** | 14 modules · 57 lessons: Core Python, Collections, Time Complexity, Sorting, 17 DSA Patterns (170 LeetCode links), OOP, Concurrency & Async/Git |
| 2 | **SQL & Databases** | Beginner | **Live** | 9 modules · 37 animated step-by-step SQL lessons |
| 3 | **FastAPI** | Beginner | **Live** | Routing, Pydantic, async/SSE, auth, testing & LangServe |
| 4 | **Cloud & Containers** | Intermediate | **Live** | Docker, Kubernetes, CI/CD & GPU basics |
| 5 | **System Design** | Intermediate | **Live** | Production GenAI architecture, scaling & design rounds |
| 6 | **Math for AI/ML** | Beginner | **Live** | 7 modules · 28 visual pages: Probability, Distributions, Inference, Regression & Descriptive Statistics |
| 7 | **Data Science** | Beginner | **Live** | 3 modules · 15 pages: NumPy, Data Visualization & Pandas |
| 8 | **Machine Learning** | Intermediate | **Live** | 2 modules · 10 pages: Foundations, EDA, Supervised Algorithms & Model Serving |
| 9 | **Deep Learning** | Intermediate | **Live** | 2 modules · 18 pages: Transformer architecture, attention math, KV-cache & interactive stages |
| 10 | **Prompt Engineering** | Intermediate | **Live** | Few-shot, CoT, structured control, context engineering & tests |
| 11 | **Generative AI** | Intermediate | **Live** | Foundations, preprocessing, embeddings, RAG, Runnables, LCEL & structured outputs |
| 12 | **Fine-Tuning & Serving** | Advanced | **Live** | LoRA/QLoRA, SFT, DPO, quantization & vLLM |
| 13 | **Agentic AI** | Advanced | **Live** | Tool calling bridge + interactive LangGraph modules |
| 14 | **MLOps & LLMOps** | Advanced | **Live** | Evals, guardrails, tracing, cost & rollouts |
| 15 | **Forward Deployed Engineer** | Final | **Live** | 6-week capstone roadmap |

## Local Development

```bash
cd course_repo
npm install
npm run dev
```

Typecheck and build for production:

```bash
npm run build
npm run preview
```

## Deploy to Vercel (Monorepo Setup)

1. Import **`pratham1659/learn-ai-ml-zero-to-prod`** in Vercel.
2. Set **Root Directory** to **`course_repo`**.
3. Keep Framework Preset as **Vite** (`npm run build` → `dist`, no env vars required).
4. Optional **Ignored Build Step** (skips unnecessary rebuilds when only notebooks or docs change):
   ```bash
   [ -n "$VERCEL_GIT_PREVIOUS_SHA" ] && git cat-file -e "$VERCEL_GIT_PREVIOUS_SHA^{commit}" 2>/dev/null && git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" HEAD -- . ':(exclude)docs' || exit 1
   ```
5. Click **Deploy**. Live at [learn-ai-ml-zero-to-prod.vercel.app](https://learn-ai-ml-zero-to-prod.vercel.app/).
