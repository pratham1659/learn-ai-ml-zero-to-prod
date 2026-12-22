import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'algorithms.py', snippet: '' };

function makeAlgLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'ml-supervised-algorithms',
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

export const ML_ALGORITHMS_MODULE: Module = {
  id: 'ml-supervised-algorithms',
  order: 2,
  title: 'Supervised Algorithms & Model Serving',
  shortTitle: 'Algorithms & Serving',
  description:
    'Master core supervised ML algorithms from scratch and with scikit-learn: Linear Regression & Gradient Descent, Logistic Regression, KNN, Naive Bayes, Decision Trees, SVM, Cross-Validation, and saving/serving models reliably.',
  tone: 'sage',
  lessons: [
    makeAlgLesson(
      'ml-linear-gradient-descent',
      1,
      'Linear Regression, Cost Function J(θ) & Gradient Descent',
      'Linear Reg & Grad Descent',
      'Fit a straight line h_θ(x) = θ₀ + θ₁x by minimizing MSE cost J(θ₀, θ₁) iteratively with Gradient Descent — and see how learning rate α controls convergence.',
      {
        sectionLabel: 'Algorithms & Serving',
        notebookPath: '03_MachineLearning/02_Algorithm/01_intro.ipynb',
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Picture descending a foggy valley blindfolded: at every step, feel the slope beneath your feet (the partial derivative gradient) and step downhill scaled by your stride length (learning rate α).',
          'Too small an α takes forever to reach the bottom; too large an α bounces wildly up the opposite wall and diverges! Test all four regimes below.',
        ],
        widget: 'gradient-descent',
        table: {
          headers: ['Manual 3-Point Check', 'Hypothesis h(x)', 'Points (1,2), (2,4), (3,6)', 'MSE Cost J = (1/2m)Σ(h−y)²'],
          rows: [
            ['Case 1: θ₀=0, θ₁=1', '1x', 'Errors: -1, -2, -3', '(1 + 4 + 9) / 6 = 2.33'],
            ['Case 2: θ₀=0, θ₁=2', '2x', 'Errors: 0, 0, 0', '0.00 (exact minimum!)'],
            ['Case 3: θ₀=0, θ₁=3', '3x', 'Errors: +1, +2, +3', '(1 + 4 + 9) / 6 = 2.33'],
          ],
        },
        codeExamples: [
          {
            filename: 'gradient_descent_scratch.py',
            label: 'Gradient Descent From Scratch',
            snippet: `import numpy as np

def run_gradient_descent(x_raw: np.ndarray, y: np.ndarray, alpha: float = 0.1, epochs: int = 200) -> tuple[float, float, float]:
    # Standardize x so gradient descent converges smoothly!
    mu, sigma = x_raw.mean(), x_raw.std()
    x = (x_raw - mu) / sigma
    m = len(y)
    theta0 = theta1 = 0.0
    cost = 0.0

    for _ in range(epochs):
        preds = theta0 + theta1 * x
        errors = preds - y
        theta0 -= alpha * (errors.sum() / m)
        theta1 -= alpha * ((errors * x).sum() / m)
        cost = float(np.mean(errors ** 2) / 2)

    return theta0, theta1, cost

if __name__ == "__main__":
    # House size (1000 sqft) -> Price ($100k)
    sizes = np.array([1.0, 1.5, 2.0, 2.5, 3.0, 3.5])
    prices = np.array([2.2, 3.1, 4.0, 5.1, 5.9, 7.0])
    alpha = float(input("Learning rate alpha (default 0.1): ").strip() or "0.1")
    t0, t1, final_cost = run_gradient_descent(sizes, prices, alpha=alpha, epochs=150)
    print(f"Learned theta0={t0:.3f}, theta1={t1:.3f}, final cost J={final_cost:.5f}")`,
          },
        ],
      }
    ),

    makeAlgLesson(
      'ml-logistic-regression',
      2,
      'Classification & Logistic Regression (Sigmoid + Log Loss)',
      'Logistic Regression',
      'Why Linear Regression fails classification (unbounded outputs, outlier tilt, non-convex MSE), how Sigmoid maps scores to [0, 1], and why Binary Cross-Entropy is convex.',
      {
        sectionLabel: 'Algorithms & Serving',
        notebookPath: '03_MachineLearning/02_Algorithm/02_classificationAlgo.ipynb',
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Classification predicts discrete labels: Binary (spam / safe), Multi-Class (cat / dog / bird), or Multi-Label (multiple tags per article).',
          'Linear Regression breaks on classification for three reasons: (1) predictions shoot past 0 and 1, (2) a single extreme outlier tilts the 0.5 boundary violently, and (3) wrapping a sigmoid inside MSE creates a bumpy non-convex cost surface.',
        ],
        table: {
          headers: ['Aspect', 'Linear Regression', 'Logistic Regression'],
          rows: [
            ['Output range', '(−∞, +∞)', '[0, 1] via Sigmoid σ(z) = 1/(1+e⁻ᶻ)'],
            ['Cost function', 'Mean Squared Error (MSE)', 'Binary Cross-Entropy (Log Loss, convex!)'],
            ['Outlier sensitivity', 'Severe — extreme x tilts threshold', 'Low — sigmoid saturates smoothly at 1.0'],
            ['Task type', 'Continuous Regression', 'Binary / Multi-Class Classification'],
          ],
        },
        codeExamples: [
          {
            filename: 'linear_vs_logistic_outlier.py',
            label: 'Outlier Trap: Linear vs Logistic',
            snippet: `import numpy as np
from sklearn.linear_model import LinearRegression, LogisticRegression

if __name__ == "__main__":
    # Anomaly score feature vs real incident (0=normal, 1=outage)
    x_clean = np.array([1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 4.5, 5.0, 5.5, 6.0]).reshape(-1, 1)
    y_clean = np.array([0, 0, 0, 0, 0, 1, 1, 1, 1, 1])

    # Add ONE extreme outage spike at x = 20.0
    x_out = np.vstack([x_clean, [[20.0]]])
    y_out = np.append(y_clean, 1)

    lin_c = LinearRegression().fit(x_clean, y_clean)
    lin_o = LinearRegression().fit(x_out, y_out)
    log_o = LogisticRegression().fit(x_out, y_out)

    # Decision boundary where prediction == 0.5
    b_lin_c = (0.5 - lin_c.intercept_) / lin_c.coef_[0]
    b_lin_o = (0.5 - lin_o.intercept_) / lin_o.coef_[0]
    b_log_o = -log_o.intercept_[0] / log_o.coef_[0][0]

    print(f"Linear boundary (clean):   x = {b_lin_c:.2f}")
    print(f"Linear boundary (outlier): x = {b_lin_o:.2f}  <-- wrecked by 1 spike!")
    print(f"Logistic boundary (out.):  x = {b_log_o:.2f}  <-- rock solid!")`,
          },
        ],
      }
    ),

    makeAlgLesson(
      'ml-core-classifiers-benchmark',
      3,
      'KNN, Naive Bayes, Decision Trees & Linear SVM Side-by-Side',
      'Core Classifiers Suite',
      'Compare all 5 classic classifiers on scaling requirements, geometry, strengths, and run a clean head-to-head benchmark in scikit-learn.',
      {
        sectionLabel: 'Algorithms & Serving',
        notebookPath: '03_MachineLearning/02_Algorithm/TitanicModels.ipynb',
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Never guess the best model on tabular data — benchmark a diverse set of fast baselines using the exact same train/test split (and scale inputs for distance/margin algorithms like KNN, SVM, and Logistic Regression!).',
        ],
        table: {
          headers: ['Model', 'Core Intuition', 'Needs Scaling?', 'Key Hyperparameter'],
          rows: [
            ['Logistic Regression', 'Linear boundary + Sigmoid prob', 'Yes (recommended)', 'C (regularization)'],
            ['KNN (k-Nearest Neighbors)', 'Majority vote of k closest points', 'YES (mandatory!)', 'n_neighbors (k)'],
            ['Gaussian Naive Bayes', 'Bayes’ theorem assuming feature independence', 'No', 'var_smoothing'],
            ['Decision Tree', 'Greedy if/else splits maximizing purity', 'No', 'max_depth'],
            ['Linear SVM (SVC)', 'Widest-margin separating hyperplane', 'YES (mandatory!)', 'C, kernel'],
          ],
        },
        codeExamples: [
          {
            filename: 'compare_5_classifiers.py',
            label: '5-Model Benchmark (Full Suite)',
            snippet: `from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier

if __name__ == "__main__":
    X, y = make_classification(
        n_samples=600, n_features=8, n_informative=5, n_redundant=1,
        weights=[0.6, 0.4], random_state=42
    )
    X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

    models = {
        "LogisticReg": make_pipeline(StandardScaler(), LogisticRegression()),
        "KNN (k=5)":   make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)),
        "GaussianNB":  GaussianNB(),
        "DecisionTree": DecisionTreeClassifier(max_depth=6, random_state=42),
        "Linear SVM":  make_pipeline(StandardScaler(), SVC(kernel="linear", random_state=42)),
    }

    print(f"{'Model':<14} {'Accuracy':>9} {'F1':>8}")
    print("-" * 34)
    for name, mdl in models.items():
        mdl.fit(X_tr, y_tr)
        preds = mdl.predict(X_te)
        print(f"{name:<14} {accuracy_score(y_te, preds):>9.3f} {f1_score(y_te, preds):>8.3f}")`,
          },
        ],
      }
    ),

    makeAlgLesson(
      'ml-eval-cross-validation',
      4,
      'Classification Metrics & 5-Fold Cross-Validation',
      'Metrics & Cross-Validation',
      'Look past raw accuracy using Confusion Matrix, Precision, Recall, and F1 — and replace lucky single splits with stable k-fold Cross-Validation.',
      {
        sectionLabel: 'Algorithms & Serving',
        notebookPath: '03_MachineLearning/02_Algorithm/TitanicModels.ipynb',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        leadParagraphs: [
          'A single 80/20 train/test split can look 5% better or worse purely by luck of which rows landed in test. k-Fold Cross-Validation trains and scores the model k separate times on rotating folds, reporting both mean AND standard deviation.',
        ],
        diagram: {
          caption: 'How 5-Fold Cross-Validation rotates the held-out validation slice across every row.',
          steps: [
            { id: 'f1', label: 'Split into 5 Folds', sublabel: '20% each', detail: 'Every observation is tested exactly once across 5 rounds.', tone: 'stone' },
            { id: 'f2', label: 'Train 4, Score 1', sublabel: 'inside Pipeline', detail: 'Fit scaler + model strictly inside each training fold to prevent leakage!', tone: 'sky' },
            { id: 'f3', label: 'Repeat ×5', sublabel: 'collect scores', detail: 'Produces [s₁, s₂, s₃, s₄, s₅] across the entire dataset.', tone: 'amber' },
            { id: 'f4', label: 'Mean ± Std', sublabel: 'honest estimate', detail: 'High mean + low std indicates a reliable, stable model.', tone: 'sage' },
          ],
        },
        table: {
          headers: ['Metric', 'Formula', 'Optimize When'],
          rows: [
            ['Precision', 'TP / (TP + FP)', 'False alarms are expensive (e.g. blocking good users)'],
            ['Recall', 'TP / (TP + FN)', 'Missing a positive is costly (e.g. fraud or outage alert)'],
            ['F1 Score', '2 · P · R / (P + R)', 'Imbalanced classes where both P and R matter'],
          ],
        },
        codeExamples: [
          {
            filename: 'cv_and_report.py',
            label: '5-Fold CV + Classification Report',
            snippet: `from sklearn.datasets import make_classification
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

if __name__ == "__main__":
    X, y = make_classification(n_samples=500, n_features=6, weights=[0.7, 0.3], random_state=7)
    pipe = make_pipeline(StandardScaler(), SVC(kernel="linear"))

    scores = cross_val_score(pipe, X, y, cv=5, scoring="f1")
    print("5-Fold F1 scores:", scores.round(3))
    print(f"Mean F1: {scores.mean():.3f} ± {scores.std():.3f}")

    X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=7, stratify=y)
    pipe.fit(X_tr, y_tr)
    preds = pipe.predict(X_te)
    print("\\nConfusion Matrix:\\n", confusion_matrix(y_te, preds))
    print("\\nReport:\\n", classification_report(y_te, preds, target_names=["Normal", "Flagged"]))`,
          },
        ],
      }
    ),

    makeAlgLesson(
      'ml-model-serving-joblib',
      5,
      'Packaging & Serving Models with joblib & Exact Column Alignment',
      'Model Serving (joblib)',
      'Persist model, scaler, and expected feature columns together, align single-row user inputs safely with zero-fill + reordering, and avoid train/serve skew.',
      {
        sectionLabel: 'Algorithms & Serving',
        notebookPath: '03_MachineLearning/02_Algorithm/project/HeartdiseaseFinal.ipynb',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        leadParagraphs: [
          'The #1 production bug when deploying tabular ML models is train/serve skew: receiving a single user request with missing one-hot columns or columns in a different order than training time.',
          'Always save the model, scaler, AND expected_columns list together (or better yet, save one single scikit-learn Pipeline artifact with joblib.dump!).',
        ],
        codeExamples: [
          {
            filename: 'save_and_serve_model.py',
            label: 'Train, Save & Predict Safely',
            snippet: `import joblib
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler

def train_and_save() -> None:
    df = pd.DataFrame({
        "latency_ms": [40, 55, 210, 340, 62, 290],
        "retries": [0, 0, 2, 4, 0, 3],
        "region": ["us", "eu", "us", "ap", "eu", "us"],
        "incident": [0, 0, 1, 1, 0, 1],
    })
    X = pd.get_dummies(df.drop(columns=["incident"]), columns=["region"], dtype=int)
    y = df["incident"]

    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    model = LogisticRegression().fit(X_scaled, y)

    joblib.dump(model, "incident_model.pkl")
    joblib.dump(scaler, "incident_scaler.pkl")
    joblib.dump(X.columns.tolist(), "incident_columns.pkl")
    print("Saved model, scaler, and", X.columns.tolist())

def predict_one(latency_ms: float, retries: int, region: str) -> str:
    model = joblib.load("incident_model.pkl")
    scaler = joblib.load("incident_scaler.pkl")
    expected_cols = joblib.load("incident_columns.pkl")

    row = pd.DataFrame([{"latency_ms": latency_ms, "retries": retries, f"region_{region}": 1}])
    for col in expected_cols:
        if col not in row.columns:
            row[col] = 0
    row = row[expected_cols]  # exact column order match!

    pred = model.predict(scaler.transform(row))[0]
    prob = model.predict_proba(scaler.transform(row))[0][1]
    return f"{'HIGH RISK' if pred == 1 else 'NORMAL'} (p={prob:.2f})"

if __name__ == "__main__":
    train_and_save()
    lat = float(input("Latency ms (default 260): ").strip() or "260")
    ret = int(input("Retries (default 3): ").strip() or "3")
    reg = input("Region us/eu/ap (default eu): ").strip() or "eu"
    print("Prediction:", predict_one(lat, ret, reg))`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'scikit-learn Model Persistence (joblib)', url: 'https://scikit-learn.org/stable/model_persistence.html' },
        ],
      }
    ),
  ],
};
