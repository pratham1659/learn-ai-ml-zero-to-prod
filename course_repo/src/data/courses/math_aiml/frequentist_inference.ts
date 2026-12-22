import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'inference.py', snippet: '' };
const SEEING_FREQ = 'https://seeing-theory.brown.edu/frequentist-inference/index.html';

function makeFreqLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'math-frequentist-inference',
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

export const MATH_FREQUENTIST_INFERENCE_MODULE: Module = {
  id: 'math-frequentist-inference',
  order: 4,
  title: 'Frequentist Inference',
  shortTitle: 'Frequentist Inference',
  description: 'Infer unknown population parameters from sample data using Point Estimation (Monte Carlo π), Confidence Intervals, and the Bootstrap.',
  tone: 'sky',
  lessons: [
    makeFreqLesson('math-point-estimation', 1, 'Point Estimation & Monte Carlo π', 'Point Estimation', 'Estimate fixed unknown parameters from sample observations—tracking bias, consistency, and variance.', {
      sectionLabel: 'Frequentist Inference',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'In frequentist statistics, true parameters (like π or a model’s real accuracy) are fixed unknown constants. An estimator turns random sample data into a best single guess.',
        'Seeing Theory illustrates this with Monte Carlo π: drop n uniform random points onto a unit square with an inscribed quarter-circle. Counting m hits inside gives π̂ = 4m / n.',
      ],
      widget: 'monte-carlo-pi',
      table: {
        headers: ['Property', 'Meaning', 'Target'],
        rows: [
          ['Unbiasedness', 'E[θ̂] = θ on average across repeated samples', 'Zero systematic drift'],
          ['Consistency', 'θ̂ → θ as sample size n → ∞', 'Improves reliably with more data'],
          ['Efficiency', 'Lower Var(θ̂) among unbiased estimators', 'Less noisy single-run estimate'],
        ],
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Point Estimation', url: `${SEEING_FREQ}#first` },
      ],
    }),
    makeFreqLesson('math-confidence-intervals', 2, 'Confidence Intervals (Interval Estimation)', 'Confidence Intervals', 'Report a plausible interval tied to coverage level 1 − α rather than trusting a single point estimate.', {
      sectionLabel: 'Frequentist Inference',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'Saying “my RAG eval scored 82%” hides sample noise. A 95% confidence interval (e.g. 76%–88%) tells teammates how tightly repeated samples pin down the true score.',
      ],
      widget: 'confidence-intervals',
      callout: {
        kind: 'warning',
        title: 'Classic Misinterpretation to Avoid',
        body: 'A 95% confidence interval does NOT mean “there is a 95% chance true μ moved inside this box.” True μ is fixed — it means if you repeated the sampling procedure many times, ~95% of constructed intervals would capture μ.',
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Confidence Intervals', url: `${SEEING_FREQ}#second` },
      ],
    }),
    makeFreqLesson('math-bootstrap', 3, 'The Bootstrap (Resampling)', 'The Bootstrap', 'Estimate estimator uncertainty numerically by resampling WITH replacement straight from your observed dataset.', {
      sectionLabel: 'Frequentist Inference',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: [
        'Exact analytical error-bar formulas break down for messy metrics like p99 latency, F1 score, or NDCG. The bootstrap skips closed-form math by treating your observed sample as a mini population and drawing thousands of resamples with replacement.',
      ],
      diagram: {
        caption: 'Always resample the exact same size n WITH replacement—some rows repeat, others are skipped.',
        steps: [
          { id: 'obs', label: 'Observed sample (n)', sublabel: 'real eval scores', detail: 'Starts from your single collected dataset of size n.', tone: 'stone' },
          { id: 'res', label: 'Resample B times', sublabel: 'with replacement', detail: 'Draws n items randomly per replicate (e.g. B = 1,000).', tone: 'sky' },
          { id: 'stat', label: 'Compute metric θ̂*', sublabel: 'per replicate', detail: 'Measures median, p99, F1, or NDCG on every bootstrap draw.', tone: 'amber' },
          { id: 'ci', label: 'Percentile CI', sublabel: '2.5% to 97.5%', detail: 'Reads empirical spread and confidence bounds directly.', tone: 'sage' },
        ],
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — The Bootstrap', url: `${SEEING_FREQ}#third` },
      ],
    }),
  ],
};
