import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'statistics.py', snippet: '' };

function makeDsLesson(
  moduleId: string,
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId,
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

export const MATH_DESCRIPTIVE_STATS_MODULE: Module = {
  id: 'ds-descriptive-statistics',
  order: 7,
  title: 'Descriptive Statistics',
    shortTitle: 'Statistics',
    description:
      'Turn raw tables into insight before modeling: variable types and encoding, frequency and cross-tab tables, core charts, central tendency and spread, five-number summaries, boxplots, outlier fences, density curves, skewness, and Z-scores.',
    tone: 'sky',
    lessons: [
      makeDsLesson(
        'ds-descriptive-statistics',
        'ds-data-tables-variables',
        1,
        'Data Tables, Variable Types & ML Encoding Rules',
        'Data Tables & Variables',
        'Organize raw records into feature matrix X and target vector y, classify every column accurately, and catch numeric-label traps like ZIP codes and IDs.',
        {
          sectionLabel: 'Descriptive Statistics',
          notebookPath: '02_DataScience/01_Statistics/02_Statistics.ipynb',
          difficulty: 'Beginner',
          readTime: '4 min read',
          leadParagraphs: [
            'Before training any model, raw information must live inside a structured Data Table where every horizontal row represents one Individual (instance/observation) and every vertical column measures one Variable (feature/attribute).',
            'In machine learning notation, input columns form the 2D feature matrix X (shape n × p) and the column you predict forms the 1D target vector y (length n), aiming to learn y ≈ f(X).',
          ],
          diagram: {
            caption: 'Decision tree for classifying every column before choosing preprocessing.',
            steps: [
              { id: 'v1', label: 'Column X', sublabel: 'apply Math Test', detail: 'Ask: does averaging or adding these values make real-world sense?', tone: 'stone' },
              { id: 'v2', label: 'Categorical (NO)', sublabel: 'Nominal vs Ordinal', detail: 'Nominal (Device, Region) → One-Hot Encoding. Ordinal (Low/Med/High) → Ordinal ranks.', tone: 'amber' },
              { id: 'v3', label: 'Quantitative (YES)', sublabel: 'Discrete vs Continuous', detail: 'Discrete (counts: 2, 150) vs Continuous (measurements: 78.45 ms) → Scaling/Normalization.', tone: 'sky' },
              { id: 'v4', label: 'Watch Traps', sublabel: 'ZIP & User IDs', detail: 'Numeric digits used as labels are Nominal Categorical — never average them!', tone: 'coral' },
            ],
          },
          table: {
            headers: ['Variable Type', 'Examples', 'Math Test (Mean?)', 'ML Preprocessing'],
            rows: [
              ['Nominal Categorical', 'Device (Mac/iOS), Color, Region', 'NO', 'One-Hot Encoding (binary flags)'],
              ['Ordinal Categorical', 'Satisfaction (Low/Med/High), Size (S/M/L/XL)', 'NO (ordered only)', 'Ordinal / Rank Encoding (1, 2, 3)'],
              ['Discrete Quantitative', 'Requests/sec, Seats, Children', 'YES (counted)', 'Scale / count features'],
              ['Continuous Quantitative', 'Latency (ms), Price ($), Speed (Mbps)', 'YES (measured)', 'StandardScaler / log transform'],
            ],
          },
          callout: {
            kind: 'note',
            title: 'Anatomy Mapping: Statistics vs Machine Learning',
            body: 'Row = Observation / Sample / Instance · Input Column = Independent Variable / Predictor / Feature (X) · Output Column = Dependent Variable / Response / Target Label (y).',
          },
          codeExamples: [
            {
              filename: 'inspect_data_table.py',
              label: 'Classify X, y & Variable Types',
              snippet: `import pandas as pd

def summarize_schema(df: pd.DataFrame, target_col: str) -> None:
    X = df.drop(columns=[target_col])
    y = df[target_col]
    print(f"Feature matrix X shape: {X.shape} | Target y shape: {y.shape}")
    for col in df.columns:
        dtype = df[col].dtype
        nunique = df[col].nunique()
        kind = "Categorical (check ID/Nominal!)" if dtype == "object" or "id" in col.lower() else "Quantitative"
        print(f"  {col:<12} dtype={str(dtype):<8} unique={nunique:<3} -> {kind}")

if __name__ == "__main__":
    data = [
        {"house_id": 101, "sqft": 1200, "bedrooms": 2, "tier": "Standard", "zip_code": "90210", "price": 300000},
        {"house_id": 102, "sqft": 1850, "bedrooms": 3, "tier": "Premium",  "zip_code": "10001", "price": 450000},
        {"house_id": 103, "sqft": 2400, "bedrooms": 4, "tier": "Luxury",   "zip_code": "94105", "price": 600000},
    ]
    df = pd.DataFrame(data)
    summarize_schema(df, target_col="price")
    # Notice: zip_code and house_id must NOT be averaged!
    print("Mean sqft:", df["sqft"].mean(), "| One-Hot tiers:\\n", pd.get_dummies(df["tier"]))`,
            },
          ],
        }
      ),

      makeDsLesson(
        'ds-descriptive-statistics',
        'ds-frequency-ogive-twoway',
        2,
        'Frequency Tables, Relative Frequency, Ogives & Two-Way Cross-Tabs',
        'Frequency, Ogives & Cross-Tabs',
        'Summarize single variables, compare unequal groups fairly with percentages, trace cumulative Ogive curves, and test relationships with Two-Way tables and confusion matrices.',
        {
          sectionLabel: 'Descriptive Statistics',
          notebookPath: '02_DataScience/01_Statistics/02_Statistics.ipynb',
          difficulty: 'Beginner–Intermediate',
          readTime: '5 min read',
          leadParagraphs: [
            'A One-Way Table summarizes a single variable by count (raw frequency f) and share (relative frequency f / N). Relative frequency is essential whenever two groups have unequal sample sizes — 40 churns out of 200 users (20%) is WORSE than 150 out of 1,000 (15%)!',
            'An Ogive plots cumulative frequency running totals — the empirical foundation of the CDF (P(X ≤ x)) and lift/ROC curves. A Two-Way Table cross-tabulates two variables simultaneously to reveal Joint, Marginal, and Conditional distributions — the exact structure of an ML Confusion Matrix.',
          ],
          diagram: {
            caption: 'From raw observations to probability insight via frequency & contingency tables.',
            steps: [
              { id: 'f1', label: 'One-Way Table', sublabel: 'counts & %', detail: 'Spot class imbalance immediately (df[col].value_counts(normalize=True)).', tone: 'stone' },
              { id: 'f2', label: 'Ogive Curve', sublabel: 'running total', detail: 'Less-Than rises 0→100%; More-Than falls 100%→0; intersection = Median!', tone: 'sky' },
              { id: 'f3', label: 'Two-Way Table', sublabel: 'row × col', detail: 'Compare P(Outcome | Group A) vs P(Outcome | Group B) to test independence.', tone: 'amber' },
              { id: 'f4', label: 'Confusion Matrix', sublabel: 'TP / FP / FN / TN', detail: 'Special 2×2 two-way table comparing Actual ground truth vs Predicted labels.', tone: 'sage' },
            ],
          },
          table: {
            headers: ['Two-Way Distribution', 'Denominator', 'Example Question'],
            rows: [
              ['Joint', 'Grand Total (N)', 'What % of ALL visitors used Mobile AND purchased? (120/500 = 24%)'],
              ['Marginal', 'Grand Total (N)', 'What % of ALL visitors used Mobile overall? (200/500 = 40%)'],
              ['Conditional', 'Row or Column Total', 'GIVEN Mobile, what % purchased? (120/200 = 60%)'],
            ],
          },
          callout: {
            kind: 'worked',
            title: 'Worked ML Confusion Matrix (1,000 Emails)',
            body: 'TP=180 (spam caught), FN=20 (missed spam), FP=10 (good email blocked), TN=790 (good email passed). Accuracy = (180+790)/1000 = 97.0% · Precision = 180/190 = 94.7% · Recall = 180/200 = 90.0%.',
          },
          codeExamples: [
            {
              filename: 'frequency_ogive_crosstab.py',
              label: 'One-Way, Ogive & Two-Way Tables',
              snippet: `import pandas as pd

if __name__ == "__main__":
    events = pd.DataFrame({
        "plan": ["Monthly"]*6 + ["Annual"]*4,
        "renewed": ["Yes","Yes","Yes","No","No","No", "Yes","Yes","Yes","No"],
        "score": [45, 55, 62, 68, 72, 75, 78, 84, 88, 95],
    })

    # 1. One-Way & Relative Frequency
    freq = events["plan"].value_counts()
    rel = events["plan"].value_counts(normalize=True).mul(100).round(1)
    print("One-Way Table:\\n", pd.DataFrame({"count": freq, "pct": rel}))

    # 2. Cumulative Frequency ("Less Than" Ogive table)
    bins = [40, 50, 60, 70, 80, 90, 100]
    counts = pd.cut(events["score"], bins=bins).value_counts().sort_index()
    ogive = pd.DataFrame({"freq": counts, "cum_freq": counts.cumsum()})
    ogive["cum_pct"] = (ogive["cum_freq"] / len(events) * 100).round(1)
    print("\\nOgive Table:\\n", ogive)

    # 3. Two-Way Table + Conditional Row %
    ct_raw = pd.crosstab(events["plan"], events["renewed"], margins=True)
    ct_row = pd.crosstab(events["plan"], events["renewed"], normalize="index").mul(100).round(1)
    print("\\nTwo-Way Counts:\\n", ct_raw)
    print("\\nConditional Renewal Rate (% by Plan):\\n", ct_row)`,
            },
          ],
        }
      ),

      makeDsLesson(
        'ds-descriptive-statistics',
        'ds-charts-histograms',
        3,
        'Bar Graphs, Pie Charts, Line Graphs, Dot Plots & Histograms',
        'Core Charts & Histograms',
        'Pick the right chart for categorical vs continuous data, enforce the Bar vs Histogram gap rule, choose bins with Sturges’ Rule, and read distribution shapes.',
        {
          sectionLabel: 'Descriptive Statistics',
          notebookPath: '02_DataScience/01_Statistics/02_Statistics.ipynb',
          difficulty: 'Beginner',
          readTime: '4 min read',
          leadParagraphs: [
            'The single most common visualization interview question is Bar Graph vs Histogram: Bar Graphs plot distinct CATEGORIES with visible spaces between bars (order is arbitrary), while Histograms plot continuous numeric BINS with touching bars (order cannot change).',
            'When plotting histograms, bin width controls clarity: too few bins oversmooths away peaks; too many bins creates a noisy comb. Sturges’ Rule offers a reliable starting count: k ≈ 1 + 3.322 · log₁₀(N).',
          ],
          table: {
            headers: ['Chart', 'Best For', 'Key Rule / ML Use'],
            rows: [
              ['Bar Graph', 'Categorical counts', 'Visible GAPS between bars; inspect class balance'],
              ['Pie Chart', 'Parts of a whole (≤ 6 slices)', 'Slice angle = proportion × 360°'],
              ['Line Graph', 'Ordered trends over time', 'Training vs validation loss curves & overfitting detection'],
              ['Dot Plot', 'Small discrete datasets', 'Shows every exact data point without binning'],
              ['Histogram', 'Continuous numeric spread', 'NO gaps; check normality, skewness, bimodal peaks & outliers'],
            ],
          },
          codeExamples: [
            {
              filename: 'sturges_histogram.py',
              label: 'Sturges’ Rule & Chart Pipeline',
              snippet: `import math
import numpy as np
import pandas as pd

if __name__ == "__main__":
    raw = input("Enter latencies in ms (blank for sample): ").strip()
    data = np.array([float(x) for x in raw.split(",")]) if raw else np.array(
        [18, 22, 24, 25, 29, 31, 32, 34, 35, 37, 41, 43, 48, 52, 65, 82]
    )

    n = len(data)
    k = round(1 + 3.322 * math.log10(n))       # Sturges' Rule
    width = math.ceil((data.max() - data.min()) / k)
    start = math.floor(data.min())
    edges = np.arange(start, data.max() + width, width)
    brackets = pd.cut(data, bins=edges, include_lowest=True)
    hist_table = brackets.value_counts().sort_index()

    print(f"n={n} -> Sturges bins k={k}, bin width={width}")
    print("Histogram Frequency Table:")
    for interval, cnt in hist_table.items():
        bar = "#" * cnt
        print(f"  {str(interval):<14} | {cnt:>2}  {bar}")

    # For Matplotlib/Seaborn rendering:
    # import seaborn as sns, matplotlib.pyplot as plt
    # sns.histplot(data, bins=edges, kde=True); plt.show()`,
              note: 'Prints an instant ASCII histogram in any terminal and shows the exact Sturges binning math used before calling sns.histplot().',
            },
          ],
        }
      ),

      makeDsLesson(
        'ds-descriptive-statistics',
        'ds-central-tendency-spread',
        4,
        'Central Tendency & Spread: Mean, Median, Mode, Variance & SD',
        'Center & Spread',
        'Summarize where data sits and how widely it scatters — handling odd/even medians, bimodal edge cases, range traps, IQR, and sample (n−1) vs population (N) variance.',
        {
          sectionLabel: 'Descriptive Statistics',
          notebookPath: '02_DataScience/01_Statistics/02_Statistics.ipynb',
          difficulty: 'Beginner–Intermediate',
          readTime: '5 min read',
          leadParagraphs: [
            'Picture an archery target: Central Tendency tells you where your arrows land on average (Mean, Median, Mode), while Spread tells you how tightly clustered they are (Range, IQR, Variance, Standard Deviation).',
            'Never trust an average alone! Two APIs can both average 100 ms yet behave completely differently if one stays within 95–105 ms (low SD) while the other spikes between 10 ms and 400 ms (high SD).',
          ],
          table: {
            headers: ['Symbol', 'Population (all N)', 'Sample (subset n)', 'Why Different?'],
            rows: [
              ['Mean', 'μ = Σxᵢ / N', 'x̄ = Σxᵢ / n', 'Same formula, Greek vs Latin letter'],
              ['Variance', 'σ² = Σ(xᵢ−μ)² / N', 's² = Σ(xᵢ−x̄)² / (n−1)', 'Bessel’s correction (n−1) removes downward bias'],
              ['Std Dev', 'σ = √σ²', 's = √s²', 'Brings spread back into original units (ms, $)'],
              ['IQR', 'Q3 − Q1', 'Q3 − Q1', 'Middle 50% spread — immune to extreme outliers'],
            ],
          },
          callout: {
            kind: 'warning',
            title: 'Edge Cases Every Data Scientist Must Handle',
            body: 'Even count n → Median is average of the two middle values. Outliers (e.g. CEO salary $1M) drag Mean sharply while Median holds steady. Categorical text labels only support Mode — never Mean/Median. Constant arrays give Variance = SD = 0.',
          },
          codeExamples: [
            {
              filename: 'center_and_spread.py',
              label: 'Full Stats Calculator (Sample vs Pop)',
              snippet: `import numpy as np
from statistics import multimode

def describe_all(values: list[float]) -> None:
    arr = np.array(values, dtype=float)
    q1, med, q3 = np.percentile(arr, [25, 50, 75])
    print(f"Data ({len(arr)}): {values}")
    print(f"Mean   : {arr.mean():.2f}")
    print(f"Median : {med:.2f}")
    print(f"Mode(s): {multimode(values)}")
    print(f"Range  : {arr.max() - arr.min():.2f}")
    print(f"IQR    : {q3 - q1:.2f} (Q1={q1:.2f}, Q3={q3:.2f})")
    print(f"Pop  Var (ddof=0): {arr.var(ddof=0):.2f} | SD: {arr.std(ddof=0):.2f}")
    print(f"Samp Var (ddof=1): {arr.var(ddof=1):.2f} | SD: {arr.std(ddof=1):.2f}")

if __name__ == "__main__":
    raw = input("Enter numbers (blank for salary example): ").strip()
    vals = [float(x) for x in raw.split(",")] if raw else [50, 50, 60, 70, 1000]
    describe_all(vals)`,
            },
          ],
        }
      ),

      makeDsLesson(
        'ds-descriptive-statistics',
        'ds-boxplots-outliers',
        5,
        'Percentiles, Five-Number Summary, Boxplots & IQR Outlier Fences',
        'Boxplots & Outliers',
        'Build a Five-Number Summary visually, detect anomalies with the 1.5 × IQR fence rule, watch Mean vs Median tug-of-war, and decide between trimming vs Winsorizing.',
        {
          sectionLabel: 'Descriptive Statistics',
          notebookPath: '02_DataScience/01_Statistics/02_Statistics.ipynb',
          difficulty: 'Intermediate',
          readTime: '5 min read',
          leadParagraphs: [
            'Outliers sneak in from sensor glitches, logging bugs, or genuine rare events (like viral traffic spikes). Drag the extreme point in the interactive boxplot below to watch Mean get pulled off-center while Median and the IQR box stay rock-solid.',
            'The Five-Number Summary captures any distribution in just five robust numbers: Minimum, Q1 (25th), Median (50th), Q3 (75th), and Maximum.',
          ],
          widget: 'boxplot-outliers',
          table: {
            headers: ['Rule / Strategy', 'Formula or Action', 'When to Choose'],
            rows: [
              ['Lower Fence', 'Q1 − 1.5 × IQR', 'Anything strictly below is flagged as a low outlier'],
              ['Upper Fence', 'Q3 + 1.5 × IQR', 'Anything strictly above is flagged as a high outlier'],
              ['Trim / Drop', 'Remove rows outside fences', 'Confirmed sensor/typo errors with plenty of rows'],
              ['Winsorize / Cap', 'np.clip(x, lower, upper)', 'Small datasets where dropping rows loses signal'],
              ['Keep & Robust Model', 'Tree models or Huber loss', 'Genuine extremes (e.g. fraud or p99 latency spikes)'],
            ],
          },
          codeExamples: [
            {
              filename: 'outliers_iqr_demo.py',
              label: 'Detect, Trim & Winsorize (Cap)',
              snippet: `import numpy as np

def iqr_outliers_pipeline(vals: list[float]) -> None:
    arr = np.array(vals, dtype=float)
    q1, med, q3 = np.percentile(arr, [25, 50, 75])
    iqr = q3 - q1
    lo, hi = q1 - 1.5 * iqr, q3 + 1.5 * iqr

    outliers = arr[(arr < lo) | (arr > hi)]
    trimmed = arr[(arr >= lo) & (arr <= hi)]
    capped = np.clip(arr, lo, hi)

    print(f"5-Number Summary: min={arr.min()}, Q1={q1}, med={med}, Q3={q3}, max={arr.max()}")
    print(f"IQR={iqr:.2f} | Fences=[{lo:.2f}, {hi:.2f}]")
    print(f"Detected outliers: {outliers.tolist()}")
    print(f"Trimmed mean={trimmed.mean():.2f} (n={len(trimmed)})")
    print(f"Capped (Winsorized): {capped.round(1).tolist()}")

if __name__ == "__main__":
    raw = input("Enter values (blank for delivery latencies): ").strip()
    data = [float(x) for x in raw.split(",")] if raw else [18, 20, 22, 23, 25, 26, 28, 30, 32, 35, 92]
    iqr_outliers_pipeline(data)`,
            },
          ],
        }
      ),

      makeDsLesson(
        'ds-descriptive-statistics',
        'ds-density-skew-zscore',
        6,
        'Density Curves, KDE, Skewness & Z-Scores (68–95–99.7)',
        'Density, Skew & Z-Scores',
        'Transition from discrete histograms to smooth KDE density curves, apply the skewness pairing rule and log transforms, and standardize features with Z-scores.',
        {
          sectionLabel: 'Descriptive Statistics',
          notebookPath: '02_DataScience/01_Statistics/02_Statistics.ipynb',
          difficulty: 'Intermediate',
          readTime: '6 min read',
          leadParagraphs: [
            'Smoothing a histogram into a Frequency Polygon and finally a Density Curve (via Kernel Density Estimation, KDE) turns raw bin counts into continuous probability area where total area always equals 1.0.',
            'Standardizing any value into a Z-score — z = (x − μ) / σ — tells you exactly how many standard deviations it sits from the mean (the mean itself is ALWAYS z = 0).',
          ],
          diagram: {
            caption: 'Evolution from choppy histogram counts to smooth continuous probability density.',
            steps: [
              { id: 'h', label: 'Histogram', sublabel: 'binned bars', detail: 'Depends heavily on bin width; jagged step transitions.', tone: 'stone' },
              { id: 'p', label: 'Frequency Polygon', sublabel: 'connect midpoints', detail: 'Easier to overlay and compare two groups cleanly.', tone: 'sky' },
              { id: 'd', label: 'Density Curve (KDE)', sublabel: 'total area = 1.0', detail: 'Smooth estimate; P(a ≤ X ≤ b) = area between a and b.', tone: 'sage' },
              { id: 'z', label: 'Z-Score Scale', sublabel: '68 / 95 / 99.7%', detail: 'StandardScaler centers mean=0 and std=1 for fair comparisons.', tone: 'amber' },
            ],
          },
          table: {
            headers: ['Shape', 'Tail Direction', 'Mean vs Median vs Mode', 'Golden Pairing Rule'],
            rows: [
              ['Symmetric (Normal)', 'Balanced both sides', 'Mean ≈ Median ≈ Mode', 'Pair Mean + Standard Deviation'],
              ['Right-Skewed (+)', 'Long tail RIGHT', 'Mode < Median < Mean', 'Pair Median + IQR · fix with np.log1p(x)'],
              ['Left-Skewed (−)', 'Long tail LEFT', 'Mean < Median < Mode', 'Pair Median + IQR · reflect/power transform'],
            ],
          },
          callout: {
            kind: 'note',
            title: '4 Everyday Uses of Z-Scores (and the 68–95–99.7 Rule)',
            body: '1) Compare apples to oranges across different units/exams. 2) Flag outliers (|z| > 3). 3) Feature scaling via StandardScaler so gradient descent converges evenly. 4) Read exact percentiles from Z-tables (68% in ±1σ, 95% in ±2σ, 99.7% in ±3σ).',
          },
          codeExamples: [
            {
              filename: 'skew_and_zscore.py',
              label: 'Skewness, Log1p & Z-Score Scaling',
              snippet: `import numpy as np
import pandas as pd

def zscore_report(values: list[float]) -> None:
    s = pd.Series(values, dtype=float)
    mean, std = s.mean(), s.std(ddof=0)
    z = (s - mean) / std
    skew_raw = s.skew()
    skew_log = np.log1p(s).skew() if (s >= 0).all() else float("nan")

    print(f"Mean={mean:.2f}, SD={std:.2f}")
    print(f"Skewness raw={skew_raw:.2f} -> after log1p={skew_log:.2f}")
    for val, zs in zip(values, z):
        flag = "  <-- OUTLIER (|z| > 2.5)" if abs(zs) > 2.5 else ""
        print(f"  x={val:>7.1f} -> z={zs:>+6.2f}{flag}")

if __name__ == "__main__":
    # Compare two different scales with Z-scores
    score_a = (82 - 70) / 8    # test A: 82 with mean 70, sd 8
    score_b = (420 - 380) / 40 # test B: 420 with mean 380, sd 40
    print(f"Apples-to-oranges check: Test A z={score_a:+.2f} vs Test B z={score_b:+.2f}")

    raw = input("Enter values (blank for skewed latencies): ").strip()
    vals = [float(x) for x in raw.split(",")] if raw else [12, 15, 16, 18, 20, 22, 24, 28, 35, 140]
    zscore_report(vals)`,
            },
          ],
        }
      ),
    ],
  };
