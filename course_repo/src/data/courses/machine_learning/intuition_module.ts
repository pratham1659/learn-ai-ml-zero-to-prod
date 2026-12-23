import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'intuition.py', snippet: '' };

function makeIntLesson(id: string, order: number, title: string, shortTitle: string, tagline: string, blogDoc: BlogLessonData): Lesson {
  return {
    id, moduleId: 'ml-prediction-intuition', order, title, shortTitle,
    duration: blogDoc.readTime, tagline,
    analogy: { title: blogDoc.sectionLabel, body: tagline },
    keyTakeaways: [], nodes: [], edges: [], steps: [],
    code: blogDoc.codeExamples?.[0] ?? blogDoc.code ?? EMPTY_CODE,
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const ML_INTUITION_MODULE: Module = {
  id: 'ml-prediction-intuition',
  order: 3,
  title: 'Prediction & Training Intuition (First Principles)',
  shortTitle: 'Training Intuition',
  description: 'Build rock-solid intuition for weighted linear predictions, column ordering bugs, and watching squared error drop step by step during training.',
  tone: 'sky',
  lessons: [
    makeIntLesson('ml-reading-time-estimator', 1, 'Weighted Prediction Models & The Swapped-Columns Trap', 'Weights & Column Order', 'Turn real-world items into feature vectors, compute weighted predictions, and catch why swapping columns breaks a trained model silently.', {
      sectionLabel: 'Training Intuition',
      difficulty: 'Beginner',
      readTime: '3 min read',
      leadParagraphs: [
        'Start with a simple linear rule: reading time = 3 min base + 2 min per page. In ML terms, features are inputs (e.g. pages, diagrams), weights multiply each feature, and bias sets the starting offset.',
        'If you train on [size, bedrooms] and accidentally pass [bedrooms, size] at prediction time, Python will NOT crash — it will silently multiply the wrong weights and return nonsense!',
      ],
      codeExamples: [{
        filename: 'weighted_estimator.py',
        label: 'Feature Weights + Training Loss Loop',
        snippet: `def estimate(features: list[float], weights: list[float], bias: float) -> float:
    assert len(features) == len(weights), "Feature/weight count mismatch"
    return sum(f * w for f, w in zip(features, weights)) + bias

if __name__ == "__main__":
    # Reading time = 3 + 2 * pages (bias=3, weight=2)
    for pages in [1, 3, 5, 13]:
        print(f"{pages:>2} pages -> {estimate([pages], [2], 3):.0f} minutes")

    # Watch training reduce squared error on x=2, target y=6
    x, y, w, rate = 2.0, 6.0, 1.0, 0.1
    print("\\nTraining w toward 3.0:")
    for step in range(5):
        error = w * x - y
        loss = error ** 2
        print(f"  step {step}: weight={w:.3f}, loss={loss:.4f}")
        w = w - rate * (2 * error * x)`,
        note: 'Loss shrinks cleanly: 16.0 → 0.64 → 0.0256. Real training averages this update across many examples, not just one.',
      }],
    }),
  ],
};
