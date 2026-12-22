import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'compound.py', snippet: '' };
const SEEING_COMPOUND = 'https://seeing-theory.brown.edu/compound-probability/index.html';

function makeCpLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'math-compound-probability',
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

export const MATH_COMPOUND_PROBABILITY_MODULE: Module = {
  id: 'math-compound-probability',
  order: 2,
  title: 'Compound Probability',
  shortTitle: 'Compound Probability',
  description: 'Set theory, Venn diagrams & De Morgan’s laws, counting (permutations & combinations), addition/multiplication rules, independence, and conditional probability.',
  tone: 'sky',
  lessons: [
    makeCpLesson('math-set-theory', 1, 'Set Theory, Venn Diagrams & De Morgan’s Laws', 'Set Theory & Venn', 'Express compound events cleanly using unions, intersections, complements, and De Morgan’s identities over sample space Ω.', {
      sectionLabel: 'Compound Probability',
      difficulty: 'Beginner',
      readTime: '3 min read',
      leadParagraphs: [
        'Think of server logs tagged with flags like A = "5xx error" and B = "auth timeout". Set notation lets you isolate requests with either flag (A ∪ B), both flags (A ∩ B), or neither ((A ∪ B)ᶜ).',
      ],
      widget: 'venn-sets',
      table: {
        headers: ['Notation', 'Name', 'Set Meaning', 'AI / Eval Example'],
        rows: [
          ['Ω / U', 'Sample Space', 'All possible outcomes', 'Every evaluated query in a test suite'],
          ['A ∪ B', 'Union', 'In A, B, or both', 'Flagged by latency OR guardrail'],
          ['A ∩ B', 'Intersection', 'In both A and B', 'True positives (predicted ∩ actual)'],
          ['Aᶜ', 'Complement', 'Everything outside A', 'Requests that passed without errors'],
          ['(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ', 'De Morgan’s Law 1', 'NOT (A or B) = (NOT A) and (NOT B)', 'Neither service failed'],
          ['(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ', 'De Morgan’s Law 2', 'NOT (A and B) = (NOT A) or (NOT B)', 'At least one check missed'],
        ],
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Set Theory', url: `${SEEING_COMPOUND}#first` },
      ],
    }),
    makeCpLesson('math-counting', 2, 'Counting: Permutations & Combinations', 'Counting (nPr & nCr)', 'Count valid sequences or subsets cleanly across order-matters vs order-ignored and with vs without replacement.', {
      sectionLabel: 'Compound Probability',
      difficulty: 'Beginner',
      readTime: '3 min read',
      leadParagraphs: [
        'When every outcome in a finite sample space is equally likely, probability becomes a counting ratio: favorable outcomes divided by total outcomes.',
        'Two questions decide the right formula immediately: (1) Does order matter? (2) Can items be reused (with replacement)?',
      ],
      table: {
        headers: ['Scenario', 'Formula', 'Example'],
        rows: [
          ['Ordered, with replacement', 'nʳ', '3-digit code from 0–9: 10³ = 1,000'],
          ['Ordered, without replacement (Permutation)', 'P(n, r) = n! / (n − r)!', 'Assign 3 distinct tasks to 5 workers: 60'],
          ['Unordered, without replacement (Combination)', 'C(n, r) = n! / (r!(n − r)!)', 'Pick 3 feature flags from 5: 10'],
          ['All arrangements of n items', 'n!', 'Queue orderings of 5 jobs: 120'],
        ],
      },
      diagram: {
        caption: 'Ask order first, replacement second—that 2-step tree picks the formula every time.',
        steps: [
          { id: 'ord', label: 'Order matters?', sublabel: 'AB ≠ BA?', detail: 'Yes → Permutation / sequence. No → Combination / subset.', tone: 'stone' },
          { id: 'rep', label: 'Replacement?', sublabel: 'reuse allowed?', detail: 'Yes → nʳ powers. No → factorial factorials shrink available pool.', tone: 'sky' },
          { id: 'cnt', label: 'Divide by Ω', sublabel: 'favorable / total', detail: 'Converts exact counts into clean probability values.', tone: 'sage' },
        ],
      },
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Counting', url: `${SEEING_COMPOUND}#second` },
      ],
    }),
    makeCpLesson('math-add-mult-rules', 3, 'Addition, Multiplication & Independence', 'Add & Multiply Rules', 'Combine probabilities of OR events without double counting, and multiply AND events correctly for independent vs dependent cases.', {
      sectionLabel: 'Compound Probability',
      difficulty: 'Beginner',
      readTime: '2 min read',
      leadParagraphs: [
        'Use Addition for OR (unions) and Multiplication for AND (intersections)—always checking whether events overlap or influence each other.',
      ],
      table: {
        headers: ['Rule', 'Formula', 'Condition / Trap'],
        rows: [
          ['Addition (General)', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'Always subtract overlap so A ∩ B is not counted twice'],
          ['Addition (Mutually Exclusive)', 'P(A ∪ B) = P(A) + P(B)', 'Only when A ∩ B = ∅ (cannot happen together)'],
          ['Multiplication (General)', 'P(A ∩ B) = P(A) · P(B | A)', 'Always true — even when B depends on A'],
          ['Multiplication (Independent)', 'P(A ∩ B) = P(A) · P(B)', 'Only when knowing A does not change P(B)'],
        ],
      },
      callout: {
        kind: 'warning',
        title: 'Mutually Exclusive ≠ Independent',
        body: 'If P(A) > 0 and P(B) > 0, mutually exclusive events (cannot happen together) are strongly dependent: observing A guarantees B did NOT happen (P(B | A) = 0).',
      },
    }),
    makeCpLesson('math-conditional-prob', 4, 'Conditional Probability P(A | B)', 'Conditional Probability', 'Update probability by shrinking the sample space strictly to outcomes where known event B occurred.', {
      sectionLabel: 'Compound Probability',
      difficulty: 'Beginner',
      readTime: '3 min read',
      leadParagraphs: [
        'Knowing that a service alert fired (event B) shrinks the universe of possibilities down to only alert-firing cases. Conditional probability asks: inside that smaller world, how often is A (real outage) actually happening?',
        'In autoregressive LLMs, every next-token prediction is literally conditional probability: P(tokenₜ | token₁, …, tokenₜ₋₁).',
      ],
      widget: 'conditional-prob',
      checklist: [
        { label: 'Core formula', body: 'P(A | B) = P(A ∩ B) / P(B), defined when P(B) > 0.' },
        { label: 'Independence test', body: 'A and B are independent iff P(A | B) = P(A).' },
        { label: 'Base-rate trap', body: 'Even a 90%-sensitive monitor yields mostly false alarms when real outages are rare (try P(A) = 2% above!).' },
      ],
      docLinks: [
        { source: 'Reference', label: 'Seeing Theory — Conditional Probability', url: `${SEEING_COMPOUND}#third` },
      ],
    }),
  ],
};
