import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'bayesian.py', snippet: '' };
const SEEING_BAYES = 'https://seeing-theory.brown.edu/bayesian-inference/index.html';

function makeBayesLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'math-bayesian-inference',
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

export const MATH_BAYESIAN_INFERENCE_MODULE: Module = {
  id: 'math-bayesian-inference',
  order: 5,
  title: 'Bayesian Inference',
  shortTitle: 'Bayesian Inference',
  description: 'Update beliefs rationally as new evidence arrives using Bayes’ Theorem, the Likelihood Function, and Prior-to-Posterior conjugate updating.',
  tone: 'sage',
  lessons: [
    makeBayesLesson('math-bayes-theorem', 1, 'Bayes’ Theorem & Base-Rate Reasoning', 'Bayes’ Theorem', 'Flip conditional probability cleanly: P(H | E) = P(E | H) · P(H) / P(E) so rare base rates never fool your alerts.', {
      sectionLabel: 'Bayesian Inference',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'Unlike frequentists who treat unknown parameters as fixed constants, Bayesian inference treats uncertainty as a probability you update whenever new evidence arrives.',
        'Think of a PagerDuty alert firing on a microservice: even a 95%-accurate monitor generates mostly false alarms if real outages happen only 1% of the time. Bayes’ theorem combines the base rate (prior) with monitor accuracy (likelihood).',
      ],
      diagram: {
        caption: 'Bayes’ theorem turns a prior belief and observed evidence into an updated posterior belief.',
        steps: [
          { id: 'prior', label: 'Prior P(H)', sublabel: 'before evidence', detail: 'How common real outages are before any alert fires (base rate).', tone: 'stone' },
          { id: 'like', label: 'Likelihood P(E | H)', sublabel: 'data fit', detail: 'Chance this alert fires assuming the outage is actually happening.', tone: 'sky' },
          { id: 'ev', label: '÷ Evidence P(E)', sublabel: 'normalizer', detail: 'Total probability the alert fires (true alerts + false alarms).', tone: 'amber' },
          { id: 'post', label: 'Posterior P(H | E)', sublabel: 'updated belief', detail: 'Revised probability of a real outage given the alert fired.', tone: 'sage' },
        ],
      },
      widget: 'conditional-prob',
      table: {
        headers: ['Term', 'Formula Role', 'Engineering Meaning'],
        rows: [
          ['Prior', 'P(H)', 'Baseline outage rate before observing logs'],
          ['Likelihood', 'P(E | H)', 'Detector recall / true-positive rate'],
          ['Evidence', 'P(E) = Σ P(E | Hᵢ)P(Hᵢ)', 'Total rate the detector triggers'],
          ['Posterior', 'P(H | E)', 'Alert precision — is this incident real?'],
        ],
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Bayes’ Theorem', url: `${SEEING_BAYES}#first` },
      ],
    }),
    makeBayesLesson('math-likelihood-function', 2, 'The Likelihood Function & MLE', 'Likelihood Function', 'Hold the observed data fixed and vary parameter θ to measure how well each candidate hypothesis explains what you saw.', {
      sectionLabel: 'Bayesian Inference',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'Probability asks: “Given model parameter θ, what data might occur?” Likelihood flips the lens: “Given the data we already observed, how plausible is each candidate parameter θ?”',
        'Maximizing the likelihood L(θ | data) — or equivalently log-likelihood log L(θ | data) — gives the Maximum Likelihood Estimate (MLE), the exact foundation behind cross-entropy loss in neural networks.',
      ],
      widget: 'likelihood-curve',
      table: {
        headers: ['Concept', 'What Is Fixed?', 'What Varies?', 'Goal'],
        rows: [
          ['Probability P(data | θ)', 'Parameter θ', 'Data outcomes', 'Predict future observations (sums/integrates to 1)'],
          ['Likelihood L(θ | data)', 'Observed data', 'Parameter θ', 'Rank competing models (does NOT have to integrate to 1)'],
          ['Log-Likelihood log L(θ)', 'Observed data', 'Parameter θ', 'Turn tiny products into stable sums for gradient descent'],
        ],
      },
      callout: {
        kind: 'note',
        title: 'AI Connection: Cross-Entropy Loss',
        body: 'Training an LLM or classifier by minimizing negative log-likelihood (cross-entropy) is literally finding weights θ that maximize the likelihood of the observed training tokens.',
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Likelihood Function', url: `${SEEING_BAYES}#second` },
      ],
    }),
    makeBayesLesson('math-prior-posterior', 3, 'Prior to Posterior (Sequential Updating)', 'Prior to Posterior', 'Watch Posterior ∝ Likelihood × Prior sharpen smoothly with every new observation using the Beta-Binomial conjugate pair.', {
      sectionLabel: 'Bayesian Inference',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'Every time a canary deployment handles another request (pass or fail), yesterday’s posterior becomes today’s prior. With a Beta(α, β) prior and Binomial pass/fail data, the math stays exact and effortless.',
        'Simply add observed passes s to α and observed failures f to β: Beta(α, β) → Beta(α + s, β + f). Notice how strong priors resist small samples, while large datasets overwhelm almost any prior.',
      ],
      widget: 'bayes-updater',
      checklist: [
        { label: 'Conjugate shortcut', body: 'Beta prior + Binomial data = Beta posterior (no numerical integration needed).' },
        { label: 'Small-sample protection', body: 'A sensible prior stops 2 lucky passes out of 2 from reporting “100% reliability.”' },
        { label: 'Large-sample convergence', body: 'As n grows, the posterior peak narrows sharply around the empirical MLE rate.' },
      ],
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Prior to Posterior', url: `${SEEING_BAYES}#third` },
      ],
    }),
  ],
};
