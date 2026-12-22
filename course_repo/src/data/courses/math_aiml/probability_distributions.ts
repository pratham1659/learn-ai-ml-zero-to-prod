import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'distributions.py', snippet: '' };
const SEEING_DIST = 'https://seeing-theory.brown.edu/probability-distributions/index.html';

function makeDistLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'math-prob-distributions',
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

export const MATH_PROB_DISTRIBUTIONS_MODULE: Module = {
  id: 'math-prob-distributions',
  order: 3,
  title: 'Probability Distributions',
  shortTitle: 'Distributions',
  description: 'Random variables, discrete PMFs (Bernoulli, Binomial, Poisson, Geometric), continuous PDFs & CDFs (Normal, Uniform, Exponential, Student-t), and the Central Limit Theorem.',
  tone: 'lavender',
  lessons: [
    makeDistLesson('math-random-variables', 1, 'Random Variables & Support', 'Random Variables', 'Map messy real-world outcomes from sample space Ω directly onto real numbers X : Ω → ℝ.', {
      sectionLabel: 'Probability Distributions',
      difficulty: 'Beginner',
      readTime: '2 min read',
      leadParagraphs: [
        'A random variable assigns a numerical value to each random outcome so we can compute averages, variances, and loss functions mathematically.',
      ],
      table: {
        headers: ['Type', 'Possible Values (Support)', 'Probability Function', 'AI / DevOps Example'],
        rows: [
          ['Discrete', 'Countable (0, 1, 2, …)', 'PMF: P(X = x) sums to 1', 'Number of retries or 5xx errors/min'],
          ['Continuous', 'Uncountable interval (ℝ or ℝ⁺)', 'PDF: ∫ f(x) dx = 1 (area!)', 'Request latency in ms or embedding coord'],
        ],
      },
      callout: {
        kind: 'note',
        title: 'Critical Distinction',
        body: 'For a continuous random variable, the probability of hitting one EXACT decimal number (like latency = 120.000000 ms) is zero. Only intervals P(a ≤ X ≤ b) have positive probability.',
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Random Variables', url: `${SEEING_DIST}#first` },
      ],
    }),
    makeDistLesson('math-discrete-distributions', 2, 'Discrete Distributions (PMF & CDF)', 'Discrete (PMF)', 'Explore Bernoulli, Binomial, Geometric, Uniform, and Poisson mass functions interactively.', {
      sectionLabel: 'Probability Distributions',
      difficulty: 'Beginner',
      readTime: '3 min read',
      leadParagraphs: [
        'Discrete distributions assign probability mass directly to countable outcomes. Their CDF F(x) = P(X ≤ x) climbs in flat staircase jumps from 0 to 1.',
      ],
      widget: 'discrete-dist',
      table: {
        headers: ['Distribution', 'Models What?', 'Mean E[X]', 'Variance Var(X)'],
        rows: [
          ['Bernoulli(p)', 'Single pass/fail trial', 'p', 'p(1 − p)'],
          ['Binomial(n, p)', 'Success count in n independent trials', 'np', 'np(1 − p)'],
          ['Geometric(p)', 'Trials until the first success', '1 / p', '(1 − p) / p²'],
          ['Poisson(λ)', 'Event counts in a fixed time window', 'λ', 'λ'],
          ['Discrete Uniform', 'Equal odds across k values', '(a + b) / 2', '((b−a+1)² − 1) / 12'],
        ],
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Discrete & Continuous', url: `${SEEING_DIST}#second` },
      ],
    }),
    makeDistLesson('math-continuous-distributions', 3, 'Continuous Distributions (PDF & CDF)', 'Continuous (PDF)', 'Understand density curves, cumulative areas, Normal/Gaussian bells, Exponential waits, and heavy-tailed Student-t.', {
      sectionLabel: 'Probability Distributions',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: [
        'A Probability Density Function (PDF) can rise above 1.0 locally—what matters is that total area under the curve equals 1. Its CDF F(x) is the smooth area accumulated from −∞ up to x.',
      ],
      table: {
        headers: ['Distribution', 'Shape / Intuition', 'Common ML / Systems Role'],
        rows: [
          ['Uniform(a, b)', 'Flat box over [a, b]', 'Random weight init & uniform sampling'],
          ['Normal N(μ, σ²)', 'Symmetric bell (68-95-99.7 rule)', 'Noise models, Gaussian priors, standardized features'],
          ['Exponential(λ)', 'Memoryless right-skewed tail', 'Time between incoming API requests or failures'],
          ['Student-t (ν)', 'Bell shape with heavier tails', 'Small-sample confidence intervals & robust modeling'],
        ],
      },
      callout: {
        kind: 'note',
        title: '68 – 95 – 99.7 Empirical Rule (Normal)',
        body: 'About 68% of draws fall within μ ± 1σ, 95% within μ ± 2σ, and 99.7% within μ ± 3σ.',
      },
    }),
    makeDistLesson('math-central-limit-theorem', 4, 'Central Limit Theorem (CLT)', 'Central Limit Theorem', 'Sample means from ANY finite-variance distribution approach a Normal bell curve as sample size n grows.', {
      sectionLabel: 'Probability Distributions',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'Even if individual request latencies are wildly skewed, the average latency across batches of 30 requests forms a remarkably clean Normal distribution centered at μ with variance σ² / n.',
      ],
      widget: 'clt-simulator',
      checklist: [
        { label: 'Resulting mean', body: 'Stays centered at the true population mean μ.' },
        { label: 'Resulting spread', body: 'Standard error shrinks as σ / √n — quadrupling sample size halves the noise!' },
        { label: 'Why ML relies on it', body: 'Justifies mini-batch gradient averages, A/B z-tests, and benchmark confidence intervals.' },
      ],
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Central Limit Theorem', url: `${SEEING_DIST}#third` },
      ],
    }),
  ],
};
