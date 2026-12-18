# Learn AI/ML — Interactive Courses (v1.0)

Visual, step-by-step interactive courses organized to mirror the repository folders, styled in a warm Claude-inspired editorial theme (light & dark mode).

## Courses (`v1.0`)

| # | Folder | Course | Status | Content |
| --- | --- | --- | --- | --- |
| 01 | `01_PythonTutorial` | **Python & DSA** | Coming Soon | Basic Python, DSA Patterns & Sorting, Advance Python & OOP |
| 02 | `02_DataScience` | **Data Science** | Coming Soon | Statistics & Probability, NumPy, Visualization, Pandas |
| 03 | `03_MachineLearning` | **Machine Learning** | Coming Soon | Foundations & EDA, Supervised Algorithms, End-to-End Models |
| 04 | `04_DeepLearning` | **Deep Learning** | Coming Soon | Perceptrons & MLPs, Backpropagation, CNNs & Sequences |
| 05 | `05_GenerativeAI` | **Generative AI** | **Live · v1.0** | 6 modules · 12 interactive lessons |
| 06 | `06_AgenticAI` | **Agentic AI** | **Live · v1.0** | 7 modules · 21 interactive LangGraph lessons |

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

## Deploy to Vercel (from this monorepo)

1. Import this GitHub repository in Vercel.
2. Set **Root Directory** to `course_repo`.
3. Keep Framework Preset as **Vite** (`npm run build` → `dist`).
4. Optional **Ignored Build Step** (avoids rebuilding when editing Python notebooks outside `course_repo/`):
   ```bash
   git diff HEAD^ HEAD --quiet -- .
   ```
5. Click **Deploy**. No environment variables or backend required.
