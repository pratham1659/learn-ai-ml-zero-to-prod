import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'decision.py', snippet: '' };

function makeDecLesson(id: string, order: number, title: string, shortTitle: string, tagline: string, blogDoc: BlogLessonData): Lesson {
  return {
    id, moduleId: 'ft-decision-memory', order, title, shortTitle,
    duration: blogDoc.readTime, tagline,
    analogy: { title: blogDoc.sectionLabel, body: tagline },
    keyTakeaways: [], nodes: [], edges: [], steps: [],
    code: blogDoc.codeExamples?.[0] ?? blogDoc.code ?? EMPTY_CODE,
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const ftDecisionMemoryModule: Module = {
  id: 'ft-decision-memory',
  order: 4,
  title: 'Prompt vs RAG vs Fine-Tuning & Memory Intuition',
  shortTitle: 'When to Fine-Tune',
  description: 'Decide clearly whether to change the prompt, the documents, or the weights — and understand why quantization shrinks memory without teaching new skills.',
  tone: 'amber',
  lessons: [
    makeDecLesson('ft-prompt-rag-weights-memory', 1, 'Change the Prompt, the Documents, or the Weights?', 'Prompt vs RAG vs Weights', 'Choose the cheapest lever that solves your real failure mode — and separate quantization (memory) from fine-tuning (behavior).', {
      sectionLabel: 'When to Fine-Tune',
      difficulty: 'Beginner–Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'Fine-tuning is rarely your first move: start by tightening the prompt, add RAG whenever knowledge changes or needs citations, and fine-tune weights ONLY for consistent tone, narrow structured formatting, or repeated domain behaviors.',
      ],
      callout: {
        kind: 'warning',
        title: 'Interview Question: Does Reducing Memory Teach New Behavior?',
        body: 'NO. Quantization (16-bit → 8-bit → 4-bit) cuts raw weight memory in half each step so models fit on smaller GPUs — it does NOT inject new facts or skills. Only fine-tuning/training updates what the model knows how to do.',
      },
      table: {
        headers: ['Precision (3B Params)', 'Raw Weight Memory', 'Trade-Off'],
        rows: [
          ['16-bit (FP16 / BF16)', '6.0 GB', 'Highest quality baseline'],
          ['8-bit (INT8)', '3.0 GB', 'Half the RAM, minimal quality drop'],
          ['4-bit (INT4 / QLoRA)', '1.5 GB', 'Fits on consumer GPUs; watch edge accuracy'],
        ],
      },
      codeExamples: [{
        filename: 'weight_memory_calc.py',
        label: 'Model Weight Memory Estimator',
        snippet: `def raw_gb(billions: float, bits: int) -> float:
    return billions * bits / 8.0

if __name__ == "__main__":
    size = float(input("Model size in billions (default 3): ").strip() or "3")
    for bits in [16, 8, 4]:
        print(f"{size:g}B @ {bits:>2}-bit -> {raw_gb(size, bits):.1f} decimal GB raw weights")`,
        note: 'Actual runtime VRAM also adds KV-cache, activations, and optimizer states during training.',
      }],
    }),
  ],
};
