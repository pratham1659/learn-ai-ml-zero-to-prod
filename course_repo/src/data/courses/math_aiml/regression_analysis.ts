import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'regression.py', snippet: '' };
const SEEING_REG = 'https://seeing-theory.brown.edu/regression-analysis/index.html';

function makeRegLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'math-regression-analysis',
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
    code: blogDoc.code ?? EMPTY_CODE,
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const MATH_REGRESSION_ANALYSIS_MODULE: Module = {
  id: 'math-regression-analysis',
  order: 6,
  title: 'Regression Analysis',
  shortTitle: 'Regression Analysis',
  description: 'Model linear relationships between variables with Ordinary Least Squares (and Anscombe’s Quartet), Pearson Correlation, and ANOVA variance decomposition (R²).',
  tone: 'coral',
  lessons: [
    makeRegLesson('math-ols-regression', 1, 'Ordinary Least Squares (OLS) & Anscombe’s Quartet', 'Ordinary Least Squares', 'Pick slope β₁ and intercept β₀ to minimize the sum of squared vertical residuals Σ(yᵢ − ŷᵢ)² — and always plot your data.', {
      sectionLabel: 'Regression Analysis',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'Suppose you want to predict API latency (y) from concurrent request load (x). Ordinary Least Squares fits a straight line ŷ = β₀ + β₁x by minimizing the total area of the vertical residual squares.',
        'Drag β₁ and β₀ below and compare your SSE against the exact OLS minimum. Then switch to the Outlier or Curved presets to see Anscombe’s Quartet warning in action.',
      ],
      widget: 'ols-regression',
      table: {
        headers: ['Term', 'Formula', 'Meaning'],
        rows: [
          ['Residual', 'eᵢ = yᵢ − ŷᵢ', 'Vertical gap between real point and fitted line'],
          ['Objective (SSE)', 'Σ(yᵢ − ŷᵢ)²', 'Squared errors penalize big misses heavily'],
          ['Closed-form slope', 'β₁ = Σ(xᵢ−x̄)(yᵢ−ȳ) / Σ(xᵢ−x̄)²', 'Covariance divided by variance of x'],
          ['Closed-form intercept', 'β₀ = ȳ − β₁x̄', 'Line always passes through centroid (x̄, ȳ)'],
        ],
      },
      callout: {
        kind: 'warning',
        title: 'Anscombe’s Quartet Caveat',
        body: 'Four completely different scatter plots (clean linear, curved, single outlier, vertical cluster) can share almost identical means, variances, correlation r, and OLS lines. Never trust summary numbers without plotting the points.',
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Ordinary Least Squares', url: `${SEEING_REG}#first` },
      ],
    }),
    makeRegLesson('math-correlation', 2, 'Correlation (Strength & Direction)', 'Correlation', 'Measure the normalized linear relationship ρ ∈ [−1, 1] between two variables — without mistaking correlation for causation.', {
      sectionLabel: 'Regression Analysis',
      difficulty: 'Beginner–Intermediate',
      readTime: '2 min read',
      leadParagraphs: [
        'Covariance changes units when you switch seconds to milliseconds. Dividing by both standard deviations produces Pearson’s correlation r ∈ [−1, +1] — a pure, unit-free measure of linear tightness and direction.',
      ],
      widget: 'correlation-anova',
      table: {
        headers: ['Value of r', 'Pattern', 'ML / Feature Interpretation'],
        rows: [
          ['r ≈ +1.0', 'Tight upward line', 'Strong positive linear predictor (watch for target leakage)'],
          ['r ≈ 0.0', 'No linear tilt', 'No linear signal (could still be nonlinear / circular!)'],
          ['r ≈ −1.0', 'Tight downward line', 'Strong inverse predictor (e.g. cache hit rate vs latency)'],
        ],
      },
      callout: {
        kind: 'note',
        title: 'Correlation ≠ Causation',
        body: 'CPU spikes and checkout drops correlate strongly, but a hidden traffic surge or lock contention might drive both. Establish causality with controlled A/B experiments, not scatter plots alone.',
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Correlation', url: `${SEEING_REG}#second` },
      ],
    }),
    makeRegLesson('math-anova', 3, 'Analysis of Variance (ANOVA) & R²', 'ANOVA & R²', 'Split total outcome variance into explained signal vs residual noise: SST = SSR + SSE, giving R² = SSR / SST.', {
      sectionLabel: 'Regression Analysis',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'How much of the spread in y does your model actually explain compared to just guessing the average ȳ? ANOVA partitions total variation (SST) into variation explained by the model (SSR) plus leftover noise (SSE).',
      ],
      diagram: {
        caption: 'Every data point’s total deviation from the mean splits cleanly into explained + residual parts.',
        steps: [
          { id: 'sst', label: 'SST (Total)', sublabel: 'Σ(yᵢ − ȳ)²', detail: 'Baseline spread if you always guessed the mean ȳ.', tone: 'stone' },
          { id: 'ssr', label: 'SSR (Explained)', sublabel: 'Σ(ŷᵢ − ȳ)²', detail: 'Variation captured by your regression line or groups.', tone: 'sage' },
          { id: 'sse', label: 'SSE (Residual)', sublabel: 'Σ(yᵢ − ŷᵢ)²', detail: 'Unexplained error left over after fitting the model.', tone: 'coral' },
          { id: 'r2', label: 'R² = SSR / SST', sublabel: '1 − SSE / SST', detail: 'Share of variance explained (0 = no fit, 1 = exact fit).', tone: 'sky' },
        ],
      },
      widget: 'correlation-anova',
      table: {
        headers: ['Metric', 'Formula', 'What It Answers'],
        rows: [
          ['R² (Coef. of determination)', '1 − SSE / SST', 'Fraction of variance captured by the model'],
          ['MSR / MSE', 'SSR/df_reg , SSE/df_err', 'Mean squared signal vs mean squared noise'],
          ['F-statistic', 'F = MSR / MSE', 'Is the explained signal bigger than random noise?'],
        ],
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — ANOVA', url: `${SEEING_REG}#third` },
      ],
    }),
  ],
};
