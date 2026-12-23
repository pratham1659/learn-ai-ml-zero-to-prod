import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'attention.py', snippet: '' };

function makeAttLesson(id: string, order: number, title: string, shortTitle: string, tagline: string, blogDoc: BlogLessonData): Lesson {
  return {
    id, moduleId: 'dl-attention-intuition', order, title, shortTitle,
    duration: blogDoc.readTime, tagline,
    analogy: { title: blogDoc.sectionLabel, body: tagline },
    keyTakeaways: [], nodes: [], edges: [], steps: [],
    code: blogDoc.codeExamples?.[0] ?? blogDoc.code ?? EMPTY_CODE,
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const dlAttentionIntuitionModule: Module = {
  id: 'dl-attention-intuition',
  order: 3,
  title: 'Attention Intuition & Causal Masking',
  shortTitle: 'Attention Intuition',
  description: 'Disambiguate words like "bank" with context, compute two-position softmax attention weights by hand, and understand why decoders cannot peek ahead.',
  tone: 'lavender',
  lessons: [
    makeAttLesson('dl-bank-and-causal-mask', 1, 'Why Context Changes Meaning & Why Decoders Mask Future Tokens', 'Attention & Causal Mask', 'Compute softmax attention shares [0.881, 0.119] in 8 lines of Python and verify what a causal decoder can and cannot see.', {
      sectionLabel: 'Attention Intuition',
      difficulty: 'Beginner–Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'The word "bank" means something totally different next to "river" vs "deposit". Self-attention lets every token inspect earlier relevant words and blend their information using softmax-normalized weights.',
        'Interview question: "Can a decoder see the word `big` while processing the earlier word `it`?" NO — causal masking hides future tokens during generation so the model cannot cheat while predicting the next word.',
      ],
      table: {
        headers: ['Position', 'Raw Score', 'Softmax Share', 'Meaning'],
        rows: [
          ['First position', '2.0', '88.1%', 'Dominates the blended representation'],
          ['Second position', '0.0', '11.9%', 'Adds minor supporting context'],
        ],
      },
      codeExamples: [{
        filename: 'softmax_attention_mini.py',
        label: '2-Position Softmax Attention',
        snippet: `from math import exp

scores = [2.0, 0.0]
values = [10.0, 5.0]

exps = [exp(s) for s in scores]
weights = [round(e / sum(exps), 3) for e in exps]
blended = round(sum(w * v for w, v in zip(weights, values)), 3)

print("Attention weights:", weights)  # [0.881, 0.119]
print("Blended output:   ", blended)  # 9.405`,
      }],
    }),
  ],
};
