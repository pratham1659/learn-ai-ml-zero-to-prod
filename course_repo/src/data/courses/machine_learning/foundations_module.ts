import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'ml_foundations.py', snippet: '' };
const SK_DOCS = 'https://scikit-learn.org/stable/user_guide.html';

function makeMlLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'ml-foundations-eda',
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

export const ML_FOUNDATIONS_MODULE: Module = {
  id: 'ml-foundations-eda',
  order: 1,
  title: 'ML Foundations, EDA & Preprocessing',
  shortTitle: 'Foundations & EDA',
  description:
    'Understand how machine learning differs from traditional software, inspect messy datasets step by step with EDA, clean errors safely, encode categories without falling into ranking traps, and build leakage-free preprocessing pipelines.',
  tone: 'amber',
  lessons: [
    makeMlLesson(
      'ml-intro-paradigms',
      1,
      'AI vs ML vs DL, Traditional Code & The 3 Learning Paradigms',
      'ML Intro & Paradigms',
      'Flip the rulebook: feed Data + Answers to learn a Model — comparing Supervised, Unsupervised, and Reinforcement Learning plus the full ML workflow.',
      {
        sectionLabel: 'Foundations & EDA',
        difficulty: 'Beginner',
        readTime: '4 min read',
        leadParagraphs: [
          'In traditional programming you hand the computer Rules + Data and get Answers. Machine Learning flips that: hand it Data + Correct Answers and the algorithm learns the Rules itself as a mathematical model.',
          'Think of AI, ML, and Deep Learning as three nested circles: AI is transportation (the broad goal), ML is a car (learning from data), and Deep Learning is an electric car (multi-layered neural networks).',
        ],
        diagram: {
          caption: 'How a machine learning system learns from history and generalizes to new inputs.',
          steps: [
            { id: 'd', label: 'Data + Labels', sublabel: 'historical examples', detail: 'Collect representative observations and outcomes (X, y).', tone: 'stone' },
            { id: 't', label: 'Training Loop', sublabel: 'fit parameters', detail: 'Algorithm adjusts internal weights to minimize prediction error.', tone: 'sky' },
            { id: 'm', label: 'Trained Model', sublabel: 'learned pattern', detail: 'Compact mathematical artifact saved for reuse (not hardcoded ifs).', tone: 'amber' },
            { id: 'p', label: 'New Prediction', sublabel: 'unseen input', detail: 'Scores brand-new requests or recommends next items in milliseconds.', tone: 'sage' },
          ],
        },
        table: {
          headers: ['Paradigm', 'Training Data', 'Feedback Signal', 'Real Example'],
          rows: [
            ['Supervised Learning', 'Labeled (X + true y)', 'Known answer key every step', 'Car price regression, spam classification'],
            ['Unsupervised Learning', 'Unlabeled (X only)', 'None — discovers structure', 'User segmentation, anomaly clustering'],
            ['Reinforcement Learning', 'Interactive environment', 'Reward / penalty over time', 'Game-playing AI, robotics, routing'],
          ],
        },
        checklist: [
          { label: 'Step 1–3', body: 'Define the problem clearly → Collect raw data → Inspect thoroughly with EDA.' },
          { label: 'Step 4–6', body: 'Clean dirt & errors → Preprocess (encode, scale, split) → Train & validate candidate models.' },
          { label: 'Real-world shift', body: 'When patterns drift (new spam, new pricing), retrain on fresh data instead of rewriting brittle if-else rules.' },
        ],
      }
    ),

    makeMlLesson(
      'ml-eda-6-step',
      2,
      'The 6-Step Exploratory Data Analysis (EDA) Procedure',
      '6-Step EDA Workflow',
      'Inspect every dataset before modeling: First Look → Quality Check → One-by-One → Relationships → Outliers → Clear Summary.',
      {
        sectionLabel: 'Foundations & EDA',
        difficulty: 'Beginner',
        readTime: '4 min read',
        leadParagraphs: [
          'Skipping EDA is like buying a used car without lifting the hood — you can train a flawless model on broken data and still ship garbage ("garbage in, garbage out").',
          'Combine Graphical EDA (histograms, boxplots, scatter plots) with Non-Graphical EDA (counts, means, medians, null percentages) across Univariate (1 column), Bivariate (2 columns), and Multivariate (3+ columns) views.',
        ],
        diagram: {
          caption: 'Follow this repeatable 6-step checklist on every new tabular dataset.',
          steps: [
            { id: 's1', label: '1. Big Picture', sublabel: 'shape & dtypes', detail: 'Check row/col counts, column meanings, and numeric vs text types.', tone: 'stone' },
            { id: 's2', label: '2. Clean Check', sublabel: 'nulls & dupes', detail: 'Spot missing cells, duplicate rows, inconsistent casing & wrong dtypes.', tone: 'coral' },
            { id: 's3', label: '3. Univariate', sublabel: 'one column', detail: 'Inspect mean/median/min/max and class balance per feature.', tone: 'sky' },
            { id: 's4', label: '4. Relationships', sublabel: 'pairs & target', detail: 'Check correlation matrix, scatter trends, and group differences.', tone: 'amber' },
            { id: 's5', label: '5. Outliers & Story', sublabel: 'decide actions', detail: 'Separate real spikes from glitches; summarize next modeling steps.', tone: 'sage' },
          ],
        },
        codeExamples: [
          {
            filename: 'eda_checklist_runner.py',
            label: 'Reusable 6-Step EDA Script',
            snippet: `import pandas as pd

def run_eda(df: pd.DataFrame, target: str) -> None:
    print("=== 1. BIG PICTURE ===")
    print(f"Shape: {df.shape}")
    print(df.dtypes.to_dict())

    print("\\n=== 2. QUALITY CHECK ===")
    print("Missing (%):\\n", (df.isnull().mean() * 100).round(1))
    print("Exact duplicates:", df.duplicated().sum())

    print("\\n=== 3. UNIVARIATE SUMMARY ===")
    print(df.describe(include="all").round(2).T[["count", "mean", "std", "min", "max"]])

    print("\\n=== 4. CORRELATION WITH TARGET ===")
    corr = df.corr(numeric_only=True)[target].sort_values(ascending=False)
    print(corr.round(3))

    print("\\n=== 5. POSSIBLE NEGATIVE/ZERO GLITCHES ===")
    for col in df.select_dtypes("number").columns:
        neg = int((df[col] < 0).sum())
        if neg:
            print(f"  WARN: {col} has {neg} negative values!")

if __name__ == "__main__":
    cars = pd.DataFrame({
        "year": [2017, 2019, 2015, 2020, 2019],
        "mileage": [35000, 18000, 62000, 9000, 18000],
        "engine_size": [1.5, 1.0, 2.0, 1.0, 1.0],
        "mpg": [54.2, 58.9, 45.1, 61.0, 58.9],
        "transmission": ["Manual", "Manual", "Automatic", "Semi-Auto", "Manual"],
        "price": [10500, 14200, 8900, 16500, 14200],
    })
    run_eda(cars, target="price")`,
          },
        ],
      }
    ),

    makeMlLesson(
      'ml-cleaning-vs-preprocessing',
      3,
      'Data Cleaning vs Data Preprocessing (Cooking Analogy)',
      'Cleaning vs Preprocessing',
      'Wash out dirt and errors first (cleaning), then chop, encode, scale, engineer, and split clean data into model-ready matrices (preprocessing).',
      {
        sectionLabel: 'Foundations & EDA',
        difficulty: 'Beginner',
        readTime: '4 min read',
        leadParagraphs: [
          'Think of cooking: Data Cleaning is washing vegetables and cutting away rotten spots (duplicates, nulls, typos, impossible values like age = −5). Data Preprocessing is chopping and seasoning clean ingredients into the exact format the recipe requires (encoding, scaling, feature engineering, train/test split).',
        ],
        table: {
          headers: ['Task', 'Phase', 'Concrete Rule'],
          rows: [
            ['Remove exact/key duplicates', 'Cleaning', 'Keep latest record per unique ID'],
            ['Drop missing rows/cols', 'Cleaning', 'Drop col if 60–80%+ empty; drop row if target missing'],
            ['Impute blanks', 'Cleaning', 'Symmetric numeric → Mean · Skewed → Median · Category → Mode'],
            ['Fix messy strings & types', 'Cleaning', 'Strip spaces, normalize casing, parse dates/currency'],
            ['Filter impossible values', 'Cleaning', 'Remove negative durations, year 1900 glitches'],
            ['Encode categories', 'Preprocessing', 'One-Hot for nominal · Ordinal ranks for ordered'],
            ['Scale & engineer features', 'Preprocessing', 'StandardScaler + ratios (e.g. shares / views)'],
            ['Split train & test (80/20)', 'Preprocessing', 'Hold back test set BEFORE fitting scalers/models!'],
          ],
        },
        codeExamples: [
          {
            filename: 'clean_and_prepare.py',
            label: 'End-to-End Clean → Feature Prep',
            snippet: `import numpy as np
import pandas as pd

def clean_listings(df: pd.DataFrame) -> pd.DataFrame:
    out = df.drop_duplicates().copy()
    # Fix whitespace & casing inconsistency
    out["city"] = out["city"].str.strip().str.title()
    # Drop impossible negative mileage
    out = out[out["mileage"] >= 0]
    # Impute skewed numeric with median, category with mode
    out["mpg"] = out["mpg"].fillna(out["mpg"].median())
    out["fuel"] = out["fuel"].fillna(out["fuel"].mode()[0])
    # Feature engineering: vehicle age + miles per year
    out["age"] = 2026 - out["year"]
    out["miles_per_year"] = (out["mileage"] / out["age"].clip(lower=1)).round(0)
    return out

if __name__ == "__main__":
    raw = pd.DataFrame({
        "city": ["  austin ", "Dallas", "AUSTIN", "Seattle", "Austin"],
        "year": [2020, 2018, 2020, 2022, 2019],
        "mileage": [30000, 52000, 30000, -100, 41000],
        "mpg": [52.0, np.nan, 52.0, 60.0, 48.0],
        "fuel": ["Petrol", "Diesel", "Petrol", None, "Hybrid"],
        "price": [15500, 11800, 15500, 19200, 17400],
    })
    cleaned = clean_listings(raw)
    print(cleaned.to_string(index=False))`,
          },
        ],
      }
    ),

    makeMlLesson(
      'ml-categorical-encoding',
      4,
      'Categorical Encoding: One-Hot vs Label Encoding Trap',
      'Encoding & Dummy Trap',
      'Why raw strings break scikit-learn, why Label Encoding imposes fake math order on nominal categories (causing ~11% accuracy drops!), dummy variable trap drop_first=True, and safe dtype casting.',
      {
        sectionLabel: 'Foundations & EDA',
        notebookPath: '03_MachineLearning/01_Foundation/Car_Prediction.ipynb',
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Linear models multiply inputs by weights — they cannot multiply "Manual" or "Diesel". Yet converting nominal categories with LabelEncoder (Petrol=0, Diesel=1, Hybrid=2) tricks the model into thinking Hybrid is "twice" Diesel!',
          'In empirical car-price regression experiments, swapping One-Hot Encoding for naive Label Encoding drops R² dramatically because of that artificial ranking trap.',
        ],
        callout: {
          kind: 'warning',
          title: 'Two Critical Encoding Bugs to Avoid',
          body: '1) Artificial Ranking Trap: Never use LabelEncoder on unordered input features X — use One-Hot Encoding with drop_first=True (prevents perfect multicollinearity, the "Dummy Variable Trap", in Linear Regression). 2) Precision Destruction Bug: Calling df.astype(int) on the whole encoded DataFrame truncates float columns like engine_size (1.6 → 1) and mpg (54.8 → 54)! Pass dtype=int ONLY to pd.get_dummies().',
        },
        table: {
          headers: ['Encoder', 'Best For', 'Safe for Linear / KNN?', 'Column Count'],
          rows: [
            ['One-Hot (drop_first=True)', 'Nominal unordered features (fuel, city)', 'YES — zero fake ordering', 'k − 1 binary cols'],
            ['Ordinal / Label Encoding', 'Ordered tiers (Low/Med/High) or target y', 'NO for nominal X', '1 integer col'],
          ],
        },
        codeExamples: [
          {
            filename: 'encoding_experiment.py',
            label: 'One-Hot vs Label Regression Test',
            snippet: `import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

def make_car_data(n: int = 240) -> pd.DataFrame:
    rng = np.random.default_rng(42)
    year = rng.integers(2014, 2024, n)
    engine = np.round(rng.uniform(1.0, 2.5, n), 1)
    fuel = rng.choice(["Petrol", "Diesel", "Hybrid"], n)
    trans = rng.choice(["Manual", "Automatic", "Semi-Auto"], n)
    bonus = np.where(fuel == "Hybrid", 4200, np.where(fuel == "Diesel", 900, 0))
    t_bonus = np.where(trans == "Automatic", 1800, np.where(trans == "Semi-Auto", 2500, 0))
    price = (year - 2010) * 1200 + engine * 2600 + bonus + t_bonus + rng.normal(0, 600, n)
    return pd.DataFrame({"year": year, "engine_size": engine, "fuel": fuel, "trans": trans, "price": price})

if __name__ == "__main__":
    df = make_car_data()
    y = df["price"]

    # 1. Safe One-Hot Encoding (dtype=int keeps engine_size as float64!)
    X_oh = pd.get_dummies(df.drop(columns=["price"]), columns=["fuel", "trans"], drop_first=True, dtype=int)
    X_tr, X_te, y_tr, y_te = train_test_split(X_oh, y, test_size=0.2, random_state=42)
    m_oh = LinearRegression().fit(X_tr, y_tr)
    print(f"One-Hot R²: {r2_score(y_te, m_oh.predict(X_te)):.4f} | engine dtype: {X_oh['engine_size'].dtype}")

    # 2. Naive Label Encoding (creates fake ordering!)
    X_lbl = df.drop(columns=["price"]).copy()
    for col in ["fuel", "trans"]:
        X_lbl[col] = LabelEncoder().fit_transform(X_lbl[col])
    X_tr2, X_te2, y_tr2, y_te2 = train_test_split(X_lbl, y, test_size=0.2, random_state=42)
    m_lbl = LinearRegression().fit(X_tr2, y_tr2)
    print(f"Label   R²: {r2_score(y_te2, m_lbl.predict(X_te2)):.4f}  <-- lower due to fake rank!")`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'scikit-learn Preprocessing Guide', url: `${SK_DOCS}#preprocessing-data` },
        ],
      }
    ),

    makeMlLesson(
      'ml-scaling-metrics-leakage',
      5,
      'Feature Scaling, Data Leakage & Regression Metrics (R², Adj R², RMSE)',
      'Scaling, Leakage & Metrics',
      'Standardize continuous features without leaking test stats, choose models that need scaling vs tree models, and evaluate regressions with MAE, RMSE, R², and Adjusted R².',
      {
        sectionLabel: 'Foundations & EDA',
        notebookPaths: [{ label: 'Car Pricing', path: '03_MachineLearning/01_Foundation/Car_Prediction.ipynb' }, { label: 'Insurance Cost', path: '03_MachineLearning/01_Foundation/insurance.ipynb' }],
        difficulty: 'Intermediate',
        readTime: '4 min read',
        leadParagraphs: [
          'If mileage ranges 0–100,000 while engine_size ranges 1.0–2.5, distance-based algorithms (KNN, SVM, K-Means) and gradient descent treat mileage as 40,000× more important. StandardScaler puts every continuous column on mean = 0, std = 1.',
          'CRITICAL LEAKAGE RULE: Always call scaler.fit_transform(X_train), then ONLY scaler.transform(X_test). Fitting on the full dataset leaks test-set mean and variance into training!',
        ],
        table: {
          headers: ['Metric', 'Formula / Meaning', 'Why Track It'],
          rows: [
            ['MAE', 'mean(|y − ŷ|)', 'Average absolute error in original units ($ or ms)'],
            ['RMSE', '√mean((y − ŷ)²)', 'Penalizes large misses harder than MAE'],
            ['R²', '1 − SSE / SST', 'Share of variance explained (always increases when adding useless cols!)'],
            ['Adjusted R²', '1 − (1−R²)(n−1)/(n−p−1)', 'Penalizes useless extra features — fairer model comparison'],
          ],
        },
        codeExamples: [
          {
            filename: 'scaling_and_regression_metrics.py',
            label: 'Leakage-Free Scaler & Adj R²',
            snippet: `import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

def adjusted_r2(r2: float, n: int, p: int) -> float:
    return 1.0 - (1.0 - r2) * (n - 1) / (n - p - 1)

if __name__ == "__main__":
    rng = np.random.default_rng(7)
    n = 200
    df = pd.DataFrame({
        "year": rng.integers(2015, 2024, n),
        "mileage": rng.integers(5000, 80000, n),
        "fuel": rng.choice(["Petrol", "Diesel", "Hybrid"], n),
    })
    y = (df["year"] - 2012) * 1400 - df["mileage"] * 0.08 + np.where(df["fuel"] == "Hybrid", 3500, 0) + rng.normal(0, 700, n)

    X_train, X_test, y_train, y_test = train_test_split(df, y, test_size=0.2, random_state=42)

    # Leakage-free Pipeline: scales ONLY continuous cols, encodes categoricals cleanly!
    prep = ColumnTransformer([
        ("num", StandardScaler(), ["year", "mileage"]),
        ("cat", OneHotEncoder(drop="first", handle_unknown="ignore"), ["fuel"]),
    ])
    pipe = Pipeline([("prep", prep), ("model", LinearRegression())])
    pipe.fit(X_train, y_train)
    preds = pipe.predict(X_test)

    r2 = r2_score(y_test, preds)
    p = pipe.named_steps["prep"].transform(X_test).shape[1]
    print(f"MAE:  \${mean_absolute_error(y_test, preds):,.0f}")
    print(f"RMSE: \${np.sqrt(mean_squared_error(y_test, preds)):,.0f}")
    print(f"R²:   {r2:.4f} | Adjusted R²: {adjusted_r2(r2, len(y_test), p):.4f}")`,
            note: 'Using ColumnTransformer + Pipeline guarantees zero data leakage across train/test splits and cross-validation.',
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'scikit-learn Pipelines & Composite Estimators', url: 'https://scikit-learn.org/stable/modules/compose.html' },
        ],
      }
    ),
  ],
};
