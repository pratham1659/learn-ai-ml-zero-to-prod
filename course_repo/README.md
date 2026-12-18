# Learn AI/ML — Interactive Courses (v1.0)

Visual, step-by-step interactive courses organized to mirror the repository folders, styled in a warm Claude-inspired editorial theme (light & dark mode).

## Courses (`v1.0`)

| Track | Course | Level | Status | Content |
| --- | --- | --- | --- | --- |
| 1 | **Python & DSA** | Beginner | Coming Soon | Basic Python, DSA Patterns & Sorting, Advance Python & OOP |
| 2 | **SQL & Databases** | Beginner | Coming Soon | Joins & Indexing, Postgres & Transactions, Redis & Vector Stores |
| 3 | **FastAPI** | Beginner | Coming Soon | Routing & Pydantic, Async & Dependencies, Auth, Testing & Deploy |
| 4 | **Cloud & Containers** | Intermediate | Coming Soon | Docker & Images, Kubernetes & Helm, GitHub Actions & GPUs |
| 5 | **System Design** | Intermediate | Coming Soon | Core Scaling & LB, Caching, Queues & Sharding, Distributed Architectures |
| 6 | **Math for AI/ML** | Beginner | Coming Soon | Linear Algebra & Matrices, Calculus & Gradients, Optimization Basics |
| 7 | **Data Science** | Beginner | Coming Soon | Statistics & Probability, NumPy, Visualization, Pandas |
| 8 | **Machine Learning** | Intermediate | Coming Soon | Foundations & EDA, Supervised Algorithms, End-to-End Models |
| 9 | **Deep Learning** | Intermediate | Coming Soon | Perceptrons & MLPs, Backpropagation, CNNs & Sequences |
| 10 | **Computer Vision & Multimodal** | Intermediate | Coming Soon | Image Models & CNNs, Vision-Language Models, Audio & Video Pipelines |
| 11 | **Generative AI** | Intermediate | **Live · v1.0** | 6 modules · 12 interactive lessons |
| 12 | **Fine-Tuning & Serving** | Advanced | Coming Soon | LoRA & QLoRA, SFT & DPO Alignment, Quantization & vLLM |
| 13 | **Agentic AI** | Advanced | **Live · v1.0** | 7 modules · 21 interactive LangGraph lessons |
| 14 | **MLOps & LLMOps** | Advanced | Coming Soon | Evals & Guardrails, Tracing & Observability, Cost, Latency & Rollouts |
| 15 | **Forward Deployed Engineer** | Final | Coming Soon | Discovery & Scoping, Rapid AI Prototyping, Integrations & Rollout |

## Local Development

```bash
cd course_repo
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Optional Local `uv` Runner (for Capstone Lab Execution)

The **Run Lab** tab works offline in Preview Mode on Vercel. To execute real Python and LangGraph cells locally with your own env vars and `uv`:

```bash
uv run course_repo/runner/local_runner.py
```

Runs strictly on `http://127.0.0.1:8765` (stdlib only, API keys stay in memory and are never written to disk).

## Deploy to Vercel (from this monorepo)

1. Import this GitHub repository in Vercel.
2. Set **Root Directory** to `course_repo`.
3. Keep Framework Preset as **Vite** (`npm run build` → `dist`).
4. Optional **Ignored Build Step** (avoids rebuilding when editing Python notebooks outside `course_repo/`):
   ```bash
   git diff HEAD^ HEAD --quiet -- .
   ```
5. Click **Deploy**. No environment variables or backend required.
