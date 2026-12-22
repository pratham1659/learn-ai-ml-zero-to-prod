import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'visualization.py', snippet: '' };

function makeVizLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'ds-data-visualization',
    order,
    title,
    shortTitle,
    duration: blogDoc.readTime,
    tagline,
    analogy: { title: blogDoc.sectionLabel, body: tagline },
    keyTakeaways: [],
    nodes: [],
    edges: [],
    steps: [],
    code: blogDoc.codeExamples?.[0] ?? blogDoc.code ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const DS_VISUALIZATION_MODULE: Module = {
  id: 'ds-data-visualization',
  order: 2,
  title: 'Data Visualization',
  shortTitle: 'Data Viz',
  description:
    'Translate raw tables into clear diagnostic charts using Matplotlib, Seaborn, and Plotly Express — covering distribution, categorical, matrix, regression, and interactive 3D visualizations.',
  tone: 'amber',
  lessons: [
    makeVizLesson(
      'ds-viz-matplotlib-basics',
      1,
      'Matplotlib vs Seaborn & the Object-Oriented Figure API',
      'Matplotlib Basics',
      'Understand how Matplotlib powers Seaborn behind the scenes, build clean subplots and inset axes with the OO API, style lines/markers, save figures, and crop images.',
      {
        sectionLabel: 'Data Visualization',
        notebookPath: '02_DataScience/03_DataVisualization/02_Matplotlib.ipynb',
        difficulty: 'Beginner',
        readTime: '4 min read',
        leadParagraphs: [
          'Think of Matplotlib as the raw canvas and paintbrush (total control over every tick, spine, and subplot), while Seaborn is the graphic designer sitting on top of Matplotlib to draw statistical charts in one or two lines.',
          'For every ML project, follow a three-step visual checklist: Univariate (histograms/boxplots) → Bivariate (scatter/heatmaps) → Model Evaluation (confusion matrices, ROC, residual plots).',
        ],
        diagram: {
          caption: 'The standard visual EDA pipeline before training and evaluating any model.',
          steps: [
            { id: 'u', label: '1. Univariate', sublabel: 'one column', detail: 'Histograms, KDE & boxplots reveal skew, bimodal groups, and outliers.', tone: 'stone' },
            { id: 'b', label: '2. Bivariate', sublabel: 'two columns', detail: 'Scatter plots & correlation heatmaps spot signal and collinearity.', tone: 'sky' },
            { id: 'c', label: '3. Clean & Engineer', sublabel: 'transform X', detail: 'Log-transform skew, drop duplicate features, cap/handle anomalies.', tone: 'amber' },
            { id: 'e', label: '4. Evaluate Model', sublabel: 'diagnostics', detail: 'Plot training loss curves, residual errors, and confusion matrices.', tone: 'sage' },
          ],
        },
        table: {
          headers: ['Feature', 'Matplotlib', 'Seaborn'],
          rows: [
            ['Philosophy', 'Low-level pixel & axis control', 'High-level statistical graphics'],
            ['Code length', '5–10 lines for styled layouts', '1–2 lines directly on Pandas DataFrames'],
            ['Best ML role', 'Custom subplots, insets & diagnostics', 'Fast EDA & correlation mapping'],
          ],
        },
        codeExamples: [
          {
            filename: 'matplotlib_oo_subplots.py',
            label: 'OO Subplots, Insets & Styling',
            snippet: `import matplotlib.pyplot as plt
import numpy as np

if __name__ == "__main__":
    x = np.linspace(0, 10, 100)
    y = np.sin(x)
    y2 = np.cos(x)

    # 1. Object-oriented subplots + styling
    fig, axes = plt.subplots(1, 2, figsize=(10, 4))
    axes[0].plot(x, y, color="#2e9387", linewidth=2.2, linestyle="-", label="sin(x)")
    axes[0].plot(x, y2, color="#e8714f", linewidth=2.0, linestyle="--", marker="o", markevery=10, markersize=5, label="cos(x)")
    axes[0].set_title("Styled Trig Curves")
    axes[0].set_xlabel("x"); axes[0].set_ylabel("value")
    axes[0].grid(alpha=0.35); axes[0].legend()

    axes[1].scatter(x[::4], y[::4] + np.random.normal(0, 0.1, 25), color="#2e9387", alpha=0.8)
    axes[1].set_title("Noisy Scatter Sample")
    plt.tight_layout()
    fig.savefig("demo_subplots.png", dpi=150)
    print("Saved demo_subplots.png")

    # 2. Inset plot using tuple rect (left, bottom, width, height)
    fig2 = plt.figure(figsize=(6, 4))
    main_ax = fig2.add_axes((0.1, 0.1, 0.82, 0.8))
    inset_ax = fig2.add_axes((0.55, 0.55, 0.32, 0.3))
    main_ax.plot(x, x ** 2, color="#24221f"); main_ax.set_title("Main: x²")
    inset_ax.plot(x[:25], x[:25] ** 2, color="#e8714f"); inset_ax.set_title("Zoomed 0–2.5")
    plt.close("all")`,
            note: 'Uses tuple coordinates (left, bottom, width, height) for fig.add_axes() and saves high-DPI PNG output cleanly.',
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Matplotlib Quick Start', url: 'https://matplotlib.org/stable/users/explain/quick_start.html' },
        ],
      }
    ),

    makeVizLesson(
      'ds-viz-distribution-plots',
      2,
      'Distribution Plots: histplot, jointplot, pairplot & rugplot',
      'Distribution Plots',
      'Inspect single-column spread, compare two numeric features jointly (scatter/hex/KDE/reg/resid), scan every feature pair at once, and overlay individual tick marks.',
      {
        sectionLabel: 'Data Visualization',
        notebookPath: '02_DataScience/03_DataVisualization/03_Distribution_Plots.ipynb',
        difficulty: 'Beginner–Intermediate',
        readTime: '4 min read',
        leadParagraphs: [
          'Distribution plots answer the first question in any dataset: how are values spread out, are there multiple peaks (bimodal), or is there a long skewed tail that needs a log transform?',
        ],
        table: {
          headers: ['Seaborn Plot', 'Variables', 'Best Question Answered'],
          rows: [
            ['histplot(..., kde=True)', '1 numeric', 'Shape, skew, modality, and bin counts'],
            ['rugplot()', '1 numeric', 'Exact tick position of every raw observation'],
            ['jointplot(kind=...)', '2 numeric', 'Relationship + marginals (scatter, hex, kde, hist, reg, resid)'],
            ['pairplot(hue=...)', 'All numeric pairs', 'Fast whole-dataset overview colored by class label'],
          ],
        },
        codeExamples: [
          {
            filename: 'seaborn_distributions.py',
            label: 'hist / joint / pair / rug',
            snippet: `import matplotlib.pyplot as plt
import seaborn as sns

if __name__ == "__main__":
    tips = sns.load_dataset("tips")

    # 1. Histogram + KDE + Rugplot overlay
    plt.figure(figsize=(8, 4))
    sns.histplot(data=tips, x="total_bill", bins=25, kde=True, color="teal")
    sns.rugplot(data=tips, x="total_bill", color="#24221f", alpha=0.4)
    plt.title("Bill Distribution with KDE & Rug Marks")
    plt.tight_layout()

    # 2. Jointplot variants: 'scatter', 'hex', 'kde', 'hist', 'reg', 'resid'
    jp = sns.jointplot(data=tips, x="total_bill", y="tip", kind="reg", height=5)
    jp.fig.suptitle("Joint Regression: Total Bill vs Tip", y=1.02)

    # 3. Pairplot across all numeric columns colored by category
    pp = sns.pairplot(tips[["total_bill", "tip", "size", "time"]], hue="time", palette="Set2")
    pp.fig.suptitle("Pairplot Overview by Time", y=1.02)
    print("Built histplot+rug, jointplot(reg), and pairplot cleanly. Call plt.show() locally.")
    plt.close("all")`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Seaborn Distribution Tutorial', url: 'https://seaborn.pydata.org/tutorial/distributions.html' },
        ],
      }
    ),

    makeVizLesson(
      'ds-viz-categorical-plots',
      3,
      'Categorical Plots: count, bar, box, violin, strip & swarm',
      'Categorical Plots',
      'Compare distributions across discrete groups — combining box/violin summaries with raw strip/swarm points so sample sizes and outliers never stay hidden.',
      {
        sectionLabel: 'Data Visualization',
        notebookPath: '02_DataScience/03_DataVisualization/04_Categorical_Plots.ipynb',
        difficulty: 'Beginner–Intermediate',
        readTime: '4 min read',
        leadParagraphs: [
          'A simple bar chart shows only the mean or count per group — hiding spread, skewness, and outliers. Pairing a violin or box plot with raw swarm/strip dots shows the FULL story across every category.',
        ],
        table: {
          headers: ['Plot', 'What It Shows', 'Watch Out'],
          rows: [
            ['countplot()', 'Raw row count per category', 'Fastest class-imbalance check'],
            ['barplot(estimator=...)', 'Summary metric (mean/median/std) + CI bar', 'Hides bimodal distributions inside a group'],
            ['boxplot()', 'Q1, Median, Q3, whiskers & outliers', 'Hides exact shape inside the box'],
            ['violinplot()', 'Full KDE density shape mirrored per group', 'Great for spotting two-peak groups'],
            ['stripplot / swarmplot', 'Every raw dot (swarm avoids overlap)', 'Slow on > 1,000 rows — use strip with alpha'],
          ],
        },
        codeExamples: [
          {
            filename: 'seaborn_categorical.py',
            label: 'Count, Bar, Box, Violin + Swarm',
            snippet: `import matplotlib.pyplot as plt
import numpy as np
import seaborn as sns

if __name__ == "__main__":
    tips = sns.load_dataset("tips")
    fig, axes = plt.subplots(2, 2, figsize=(11, 8))

    # 1. Countplot with hue
    sns.countplot(data=tips, x="day", hue="time", ax=axes[0, 0])
    axes[0, 0].set_title("Count by Day & Time")

    # 2. Barplot with custom estimator (median instead of mean)
    sns.barplot(data=tips, x="day", y="tip", estimator=np.median, ax=axes[0, 1])
    axes[0, 1].set_title("Median Tip by Day")

    # 3. Boxplot grouped by two categories
    sns.boxplot(data=tips, x="day", y="total_bill", hue="time", ax=axes[1, 0])
    axes[1, 0].set_title("Bill Spread & Outliers")

    # 4. Violin + Swarm overlay (shape + raw points!)
    sns.violinplot(data=tips, x="day", y="tip", inner=None, alpha=0.5, ax=axes[1, 1])
    sns.swarmplot(data=tips, x="day", y="tip", size=2.5, color="#24221f", ax=axes[1, 1])
    axes[1, 1].set_title("Violin + Swarm Overlay")

    plt.tight_layout()
    print("Generated 4-panel categorical comparison grid.")
    plt.close("all")`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Seaborn Categorical Tutorial', url: 'https://seaborn.pydata.org/tutorial/categorical.html' },
        ],
      }
    ),

    makeVizLesson(
      'ds-viz-matrix-plots',
      4,
      'Matrix Plots: Correlation Heatmaps, Pivot Tables & Clustermaps',
      'Matrix & Heatmaps',
      'Spot multicollinearity across all numeric features at once, visualize pivot grids like monthly traffic, draw confusion matrices, and hierarchically cluster rows/cols.',
      {
        sectionLabel: 'Data Visualization',
        notebookPath: '02_DataScience/03_DataVisualization/05_Matrixplot.ipynb',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        leadParagraphs: [
          'Think of a heatmap as a thermal camera for a 2D table: bright/warm cells highlight high values or strong positive correlation, while cool cells highlight low values or inverse relationships.',
          'In ML workflows, heatmaps do double duty: checking feature correlation (> 0.85 signals redundant multicollinearity) and plotting classification Confusion Matrices.',
        ],
        codeExamples: [
          {
            filename: 'matrix_heatmaps.py',
            label: 'Correlation, Pivot, CM & Clustermap',
            snippet: `import matplotlib.pyplot as plt
import numpy as np
import seaborn as sns

if __name__ == "__main__":
    # 1. Correlation matrix heatmap (numeric_only=True!)
    tips = sns.load_dataset("tips")
    corr = tips.corr(numeric_only=True)
    plt.figure(figsize=(5, 4))
    sns.heatmap(corr, annot=True, fmt=".2f", cmap="coolwarm", vmin=-1, vmax=1, linewidths=0.5)
    plt.title("Feature Correlation Matrix")

    # 2. Pivot table heatmap on flights traffic
    flights = sns.load_dataset("flights")
    pivot = flights.pivot_table(index="month", columns="year", values="passengers", observed=False)
    plt.figure(figsize=(9, 5))
    sns.heatmap(pivot, cmap="viridis", linewidths=0.3)
    plt.title("Monthly Flights Heatmap")

    # 3. Hierarchical clustermap groups similar rows & columns
    sns.clustermap(pivot, standard_scale=1, cmap="mako")

    # 4. ML Confusion Matrix (0=Safe, 1=Fraud)
    cm = np.array([[850, 40], [15, 95]])
    plt.figure(figsize=(4.5, 4))
    sns.heatmap(cm, annot=True, fmt="d", cmap="Blues",
                xticklabels=["Pred Safe", "Pred Fraud"],
                yticklabels=["True Safe", "True Fraud"])
    plt.title("Fraud Classifier Confusion Matrix")
    print("Correlation matrix:\\n", corr.round(2))
    plt.close("all")`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Seaborn Heatmap API', url: 'https://seaborn.pydata.org/generated/seaborn.heatmap.html' },
        ],
      }
    ),

    makeVizLesson(
      'ds-viz-regression-plots',
      5,
      'Regression Plots: regplot, Faceted lmplot & Residual Diagnostics',
      'Regression & Residuals',
      'Visualize linear trends across subgroups using lmplot facets (hue/col/row) and verify linear-model assumptions instantly with residplot.',
      {
        sectionLabel: 'Data Visualization',
        notebookPath: '02_DataScience/03_DataVisualization/06_Regression_Plots.ipynb',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'Always inspect residuals (actual − predicted) after fitting a linear trend! Random scatter centered around y = 0 confirms a linear model fits well; a U-shaped curve screams "non-linear pattern — add polynomial features or use a tree model."',
        ],
        table: {
          headers: ['Function', 'Scope', 'Strength'],
          rows: [
            ['sns.regplot()', 'Axes-level (fits inside subplots)', 'Simple fast scatter + OLS line + CI band'],
            ['sns.lmplot()', 'Figure-level (creates own FacetGrid)', 'Splits plots automatically by hue, col, and row'],
            ['sns.residplot()', 'Axes-level', 'Plots residuals y − ŷ around 0 to catch curvature'],
          ],
        },
        codeExamples: [
          {
            filename: 'regression_plots.py',
            label: 'regplot, lmplot Facets & residplot',
            snippet: `import matplotlib.pyplot as plt
import seaborn as sns

if __name__ == "__main__":
    tips = sns.load_dataset("tips")

    # 1. Simple regplot + residual plot side-by-side
    fig, axes = plt.subplots(1, 2, figsize=(10, 4))
    sns.regplot(data=tips, x="total_bill", y="tip", scatter_kws={"alpha": 0.55}, line_kws={"color": "#e8714f"}, ax=axes[0])
    axes[0].set_title("Linear Fit: Total Bill vs Tip")

    sns.residplot(data=tips, x="total_bill", y="tip", color="#2e9387", ax=axes[1])
    axes[1].axhline(0, linestyle="--", color="#24221f", alpha=0.6)
    axes[1].set_title("Residuals (look for random cloud)")
    plt.tight_layout()

    # 2. Faceted lmplot across subgroups
    sns.lmplot(
        data=tips, x="total_bill", y="tip",
        hue="time", col="day", col_wrap=2,
        markers=["o", "s"], height=3.5, aspect=1.2,
    )
    print("Built regplot, residplot, and faceted lmplot cleanly.")
    plt.close("all")`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Seaborn Regression Tutorial', url: 'https://seaborn.pydata.org/tutorial/regression.html' },
        ],
      }
    ),

    makeVizLesson(
      'ds-viz-plotly-interactive',
      6,
      'Interactive Charts & 3D Plots with Plotly Express',
      'Plotly Interactive',
      'Build hoverable, zoomable web charts (line, bar, scatter, histogram, violin, 3D scatter) using modern Plotly Express — replacing legacy Cufflinks.',
      {
        sectionLabel: 'Data Visualization',
        notebookPath: '02_DataScience/03_DataVisualization/07_Plotly_and_Cufflinks.ipynb',
        difficulty: 'Beginner–Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'Static PNGs are great for reports; Plotly Express creates interactive HTML charts with hover tooltips, legend filtering, box-zooming, and full 3D orbit controls out of the box (replacing the deprecated Cufflinks wrapper).',
        ],
        codeExamples: [
          {
            filename: 'plotly_express_demo.py',
            label: 'Interactive 2D & 3D Charts',
            snippet: `import plotly.express as px
import seaborn as sns

if __name__ == "__main__":
    tips = sns.load_dataset("tips")

    # 1. Interactive scatter with hover metadata
    fig_scatter = px.scatter(
        tips, x="total_bill", y="tip", color="time", size="size",
        hover_data=["day"], title="Interactive Bill vs Tip"
    )

    # 2. Interactive bar of average tip by day
    avg_by_day = tips.groupby("day", observed=False)["tip"].mean().reset_index()
    fig_bar = px.bar(avg_by_day, x="day", y="tip", title="Average Tip by Day")

    # 3. Interactive violin + box overlay
    fig_violin = px.violin(tips, x="day", y="total_bill", color="time", box=True, title="Bill Distribution")

    # 4. Interactive 3D scatter (impossible cleanly in legacy Cufflinks!)
    fig_3d = px.scatter_3d(tips, x="total_bill", y="tip", z="size", color="time", title="3D Bill / Tip / Party Size")

    fig_scatter.write_html("interactive_scatter.html")
    print("Exported interactive_scatter.html (and built bar, violin, 3D figures).")`,
            note: 'Run locally with fig_scatter.show() in a notebook or open the exported HTML file in any browser.',
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Plotly Express Documentation', url: 'https://plotly.com/python/plotly-express/' },
        ],
      }
    ),
  ],
};
