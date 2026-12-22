import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';
import { MATH_BAYESIAN_INFERENCE_MODULE } from './bayesian_inference';
import { MATH_COMPOUND_PROBABILITY_MODULE } from './compound_probability';
import { MATH_DESCRIPTIVE_STATS_MODULE } from './descriptive_statistics';
import { MATH_FREQUENTIST_INFERENCE_MODULE } from './frequentist_inference';
import { MATH_PROB_DISTRIBUTIONS_MODULE } from './probability_distributions';
import { MATH_REGRESSION_ANALYSIS_MODULE } from './regression_analysis';

const EMPTY_CODE = { filename: 'probability.py', snippet: '' };
const SEEING_BASIC = 'https://seeing-theory.brown.edu/basic-probability/index.html';

function makeMathLesson(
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
    code: blogDoc.code ?? EMPTY_CODE,
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const MATH_AIML_MODULES: Module[] = [
  {
    id: 'math-basic-probability',
    order: 1,
    title: 'Basic Probability',
    shortTitle: 'Basic Probability',
    description: 'Sample spaces, Kolmogorov axioms, chance events, weighted coins/dice, Law of Large Numbers, Expectation, Variance, Standard Deviation, linearity properties, and Chebyshev’s inequality.',
    tone: 'amber',
    lessons: [
      makeMathLesson('math-basic-probability', 'math-axioms-space', 1, 'Sample Space, Events & Probability Axioms', 'Axioms & Sample Space', 'Every probability model rests on three Kolmogorov axioms governing outcomes in sample space Ω.', {
        sectionLabel: 'Basic Probability',
        difficulty: 'Beginner',
        readTime: '2 min read',
        leadParagraphs: [
          'Before computing any odds, define the sample space Ω (every possible outcome) and the events (subsets of Ω) you care about. Assigning numerical labels to outcomes (e.g. Heads = 1, Tails = 0; or HTTP 5xx = 1, OK = 0) turns an event into a random variable.',
        ],
        table: {
          headers: ['Axiom', 'Rule', 'Intuition'],
          rows: [
            ['1. Non-negativity', 'P(E) ≥ 0 for every event E', 'Probabilities can never be negative'],
            ['2. Normalization', 'P(Ω) = 1', 'Something in the sample space must happen'],
            ['3. Additivity', 'P(A ∪ B) = P(A) + P(B) if A ∩ B = ∅', 'Disjoint events add without overlap'],
          ],
        },
        checklist: [
          { label: 'Immediate consequence 1', body: '0 ≤ P(E) ≤ 1 always (0 = impossible, 1 = certain).' },
          { label: 'Immediate consequence 2', body: 'Complement rule: P(Eᶜ) = 1 − P(E).' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Seeing Theory — Basic Probability', url: SEEING_BASIC },
        ],
      }),
      makeMathLesson('math-basic-probability', 'math-chance-events', 2, 'Chance Events, Weighted Coins & Law of Large Numbers', 'Chance Events', 'Short runs fluctuate wildly; empirical frequencies converge toward theoretical P(event) as independent trials grow.', {
        sectionLabel: 'Basic Probability',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Think of rolling out a new API route behind a canary flag: if 10 requests hit it, random noise can look like 0% or 30% errors. Watch 1,000 requests and the observed failure rate settles near the true underlying probability.',
          'Just like a fair coin (P = 0.5) versus an unfair/weighted coin, adjusting the underlying weight shifts where the long-run empirical frequency converges.',
        ],
        widget: 'chance-events',
        table: {
          headers: ['Concept', 'Meaning', 'AI / Engineering Example'],
          rows: [
            ['Theoretical probability', 'Model-defined P(E) in [0, 1]', 'LLM softmax probability for next token'],
            ['Empirical frequency', 'Observed hits / total trials', 'Measured error rate in canary traffic'],
            ['Law of Large Numbers', 'Empirical → true P as n grows', 'Why tiny A/B tests mislead teams'],
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'Seeing Theory — Chance Events', url: `${SEEING_BASIC}#first` },
        ],
      }),
      makeMathLesson('math-basic-probability', 'math-expectation', 3, 'Expectation (Expected Value) & Linearity', 'Expectation E[X]', 'The probability-weighted average E[X] = Σ x · P(x)—plus the powerhouse linearity rule E[aX + b] = aE[X] + b.', {
        sectionLabel: 'Basic Probability',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Imagine estimating average API response time across fast cache hits and rare slow DB scans. Expectation multiplies each outcome by its probability and adds them up: E[X] = Σ x · P(x).',
          'For a fair 6-sided die, E[X] = (1+2+3+4+5+6)/6 = 3.5 — notice the expected value doesn’t even need to be a single achievable outcome; it is the long-run sample average.',
        ],
        widget: 'expectation-variance',
        table: {
          headers: ['Property', 'Formula', 'Why It Helps'],
          rows: [
            ['Discrete expectation', 'E[X] = Σ x · P(x)', 'Weighted center of probability mass'],
            ['Continuous expectation', 'E[X] = ∫ x · f(x) dx', 'Same idea using density f(x)'],
            ['Scaling & shifting', 'E[aX + b] = aE[X] + b', 'Convert units (e.g. seconds → ms) cleanly'],
            ['Linearity of sum', 'E[X + Y] = E[X] + E[Y]', 'Always holds — even when X and Y depend!'],
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'Seeing Theory — Expectation', url: `${SEEING_BASIC}#second` },
        ],
      }),
      makeMathLesson('math-basic-probability', 'math-variance', 4, 'Variance, Standard Deviation & Shortcut Formula', 'Variance & Std Dev', 'Measure spread around the mean with Var(X) = E[(X − μ)²] = E[X²] − (E[X])² and σ = √Var(X).', {
        sectionLabel: 'Basic Probability',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Two microservices can both average 100 ms latency yet behave completely differently: Service A stays in 95–105 ms (low variance), while Service B bounces between 10 ms and 400 ms (high variance).',
          'For a fair uniform 6-sided die, E[X] = 3.5 and Var(X) ≈ 2.92 (σ ≈ 1.71). In Seeing Theory, variance is also illustrated via card draws comparing sample variance against theoretical variance.',
        ],
        widget: 'expectation-variance',
        table: {
          headers: ['Formula / Property', 'Expression', 'Key Detail'],
          rows: [
            ['Definition', 'Var(X) = E[(X − μ)²]', 'Average squared distance from mean μ'],
            ['Shortcut identity', 'Var(X) = E[X²] − (E[X])²', 'Faster for analytical & single-pass math'],
            ['Standard deviation', 'σ = √Var(X)', 'Back in original units (ms, tokens, $)'],
            ['Shift invariance', 'Var(X + b) = Var(X)', 'Adding a constant moves center, not spread'],
            ['Scaling rule', 'Var(aX) = a² · Var(X)', 'Scaling by a multiplies variance by a²'],
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'Seeing Theory — Variance', url: `${SEEING_BASIC}#third` },
        ],
      }),
      makeMathLesson('math-basic-probability', 'math-chebyshev-lln', 5, 'Markov’s, Chebyshev’s Inequality & Weak LLN', 'Chebyshev & Bounds', 'Bound tail probability without knowing the distribution shape—and see why sample means stabilize.', {
        sectionLabel: 'Basic Probability',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Sometimes you only know a variable’s mean and variance—not whether it is bell-shaped or heavily skewed. Markov’s and Chebyshev’s inequalities give distribution-free worst-case tail guarantees.',
        ],
        table: {
          headers: ['Inequality', 'Statement', 'Practical Meaning'],
          rows: [
            ['Markov’s Inequality', 'P(X ≥ a) ≤ E[X] / a (for X ≥ 0, a > 0)', 'Bounds extreme high values using only the mean'],
            ['Chebyshev’s Inequality', 'P(|X − μ| ≥ kσ) ≤ 1 / k²', 'At least 75% within 2σ, 89% within 3σ for ANY distribution'],
            ['Weak Law of Large Numbers', 'P(|X̄ₙ − μ| ≥ ε) → 0 as n → ∞', 'Follows directly from Chebyshev because Var(X̄ₙ) = σ² / n'],
          ],
        },
        callout: {
          kind: 'note',
          title: 'Why k = 2 gives 75% and k = 3 gives 89%',
          body: 'At k = 2, at most 1/2² = 25% of outcomes lie ≥ 2σ from μ. At k = 3, at most 1/3² ≈ 11.1% lie ≥ 3σ away — even for wildly skewed latency or heavy-tailed errors.',
        },
      }),
    ],
  },
  MATH_COMPOUND_PROBABILITY_MODULE,
  MATH_PROB_DISTRIBUTIONS_MODULE,
  MATH_FREQUENTIST_INFERENCE_MODULE,
  MATH_BAYESIAN_INFERENCE_MODULE,
  MATH_REGRESSION_ANALYSIS_MODULE,
  MATH_DESCRIPTIVE_STATS_MODULE,
];
