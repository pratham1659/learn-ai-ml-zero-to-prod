import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'numpy_demo.py', snippet: '' };
const NP_DOCS = 'https://numpy.org/doc/stable/user/quickstart.html';

function makeNpLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'ds-numpy-arrays',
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

export const DS_NUMPY_MODULE: Module = {
  id: 'ds-numpy-arrays',
  order: 1,
  title: 'NumPy Arrays & Vectorization',
  shortTitle: 'NumPy',
  description:
    'Master fast numerical computing in Python with NumPy: typed contiguous arrays, vectorized operations, reshaping and stacking, broadcasting rules, ML loss formulas, missing values, and essential array utilities.',
  tone: 'sky',
  lessons: [
    makeNpLesson(
      'ds-numpy-basics-attributes',
      1,
      'Array Creation, Attributes, Upcasting & Speed vs Lists',
      'Creation & Attributes',
      'Why NumPy crushes Python lists on memory and speed, every core array constructor, dtype upcasting, attributes (.ndim/.shape/.size/.nbytes), and astype().',
      {
        sectionLabel: 'NumPy',
        notebookPath: '02_DataScience/02_NumpyPython/01_Introduction_numpy.ipynb',
        difficulty: 'Beginner',
        readTime: '5 min read',
        leadParagraphs: [
          'A Python list is a box of pointers to separate boxed objects scattered across RAM. A NumPy ndarray stores values of ONE single type packed tightly in contiguous C memory — unlocking vectorized CPU math that runs 10×–50× faster while using a fraction of the RAM.',
        ],
        table: {
          headers: ['Constructor', 'Purpose', 'Example'],
          rows: [
            ['np.array(seq, dtype=...)', 'From list/tuple/range', 'np.array([1, 2, 3], dtype=float)'],
            ['np.arange(start, stop, step)', 'Stepped sequence', 'np.arange(0, 12).reshape(3, 4)'],
            ['np.linspace(a, b, n)', 'n evenly spaced points', 'np.linspace(-5, 5, 100)'],
            ['np.zeros / ones / full', 'Constant-filled arrays', 'np.full((2, 3), 7)'],
            ['np.identity / eye', 'Diagonal matrices', 'np.eye(3, k=1)'],
            ['np.random.rand / randint', 'Random uniform/int', 'np.random.randint(1, 10, (2, 3))'],
          ],
        },
        callout: {
          kind: 'note',
          title: 'Single-Dtype Upcasting Rule',
          body: 'Mixing types inside np.array([1, 2.5, 3]) silently upcasts everything to float64; mixing a string turns every element into <U32 strings. Inspect .dtype and .nbytes (size × itemsize) whenever memory matters.',
        },
        codeExamples: [
          {
            filename: 'numpy_creation_and_speed.py',
            label: 'Create, Inspect & Benchmark',
            snippet: `import sys
import time
import numpy as np

if __name__ == "__main__":
    # 1. Constructors & attributes
    a = np.arange(1, 13).reshape(3, 4)
    print(f"ndim={a.ndim}, shape={a.shape}, size={a.size}, dtype={a.dtype}, nbytes={a.nbytes}")
    print("Cast to float32 -> nbytes:", a.astype(np.float32).nbytes)
    print("linspace(0, 1, 5):", np.linspace(0, 1, 5))
    print("full(2x2, 9):\\n", np.full((2, 2), 9))
    print("eye(3, k=1):\\n", np.eye(3, k=1))

    # 2. Upcasting demo
    mixed = np.array([1, 2.5, True])
    print("Upcast dtype:", mixed.dtype, "->", mixed)

    # 3. Memory & speed: Python list vs NumPy array
    n = int(input("Benchmark size (default 500000): ").strip() or "500000")
    py_list = list(range(n))
    np_arr = np.arange(n)

    t0 = time.perf_counter()
    _ = [x + 10 for x in py_list]
    t_list = time.perf_counter() - t0

    t1 = time.perf_counter()
    _ = np_arr + 10
    t_np = time.perf_counter() - t1

    print(f"List: {t_list:.4f}s (~{sys.getsizeof(py_list)//1024} KB) vs NumPy: {t_np:.4f}s (~{np_arr.nbytes//1024} KB)")`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'NumPy Quickstart Guide', url: NP_DOCS },
        ],
      }
    ),

    makeNpLesson(
      'ds-numpy-ops-reshape-stack',
      2,
      'Vectorized Math, axis=0 vs axis=1, Reshaping, Stacking & Splitting',
      'Ops, Axis & Reshaping',
      'Element-wise arithmetic, relational masks, axis direction rule, dot product, reshape(-1) vs resize, ravel, hstack/vstack/stack, and array_split.',
      {
        sectionLabel: 'NumPy',
        notebookPaths: [{ label: 'NumPy Intro', path: '02_DataScience/02_NumpyPython/01_Introduction_numpy.ipynb' }, { label: 'Intro Tasks', path: '02_DataScience/02_NumpyPython/Task_01_NumPy_intro.ipynb' }],
        difficulty: 'Beginner–Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Understanding axis=0 vs axis=1 saves hours of silent ML bugs: axis=0 collapses DOWN rows (giving one result per COLUMN), while axis=1 collapses ACROSS columns (giving one result per ROW).',
          'Use reshape(-1, cols) to let NumPy infer one dimension automatically — note that reshape preserves element count, whereas resize() repeats or truncates values.',
        ],
        diagram: {
          caption: 'Quick visual rule for NumPy axis reduction, reshaping, and stacking.',
          steps: [
            { id: 'ax0', label: 'axis=0', sublabel: 'down columns ↓', detail: 'Sums/means each column across all rows.', tone: 'sky' },
            { id: 'ax1', label: 'axis=1', sublabel: 'across rows →', detail: 'Sums/means each row across all columns.', tone: 'amber' },
            { id: 'rs', label: 'reshape(-1)', sublabel: 'infer dim', detail: 'Zero data copy when contiguous; .ravel() flattens to 1D view.', tone: 'sage' },
            { id: 'st', label: 'stack / split', sublabel: 'h / v / new axis', detail: 'hstack/vstack join existing axes; np.stack creates a brand-new axis.', tone: 'stone' },
          ],
        },
        codeExamples: [
          {
            filename: 'numpy_ops_stack_split.py',
            label: 'Axis Math, Reshape, Stack & Split',
            snippet: `import numpy as np

if __name__ == "__main__":
    m = np.arange(1, 13).reshape(3, 4)
    print("Matrix (3x4):\\n", m)
    print("Col sums (axis=0):", m.sum(axis=0))
    print("Row sums (axis=1):", m.sum(axis=1))
    print("mean/median/std/var:", m.mean(), np.median(m), round(m.std(), 2), round(m.var(), 2))
    print("cumsum:", np.cumsum(m[0]), "| clip(3..9):", np.clip(m[0], 3, 9))

    # Dot product, transpose & ravel
    b = np.arange(12).reshape(4, 3)
    print("Dot (3x4 @ 4x3) shape:", np.dot(m, b).shape)
    print("Transpose shape:", m.T.shape, "| Ravel:", m.ravel())

    # Stacking & splitting (array_split handles uneven divisions!)
    x = np.array([[1, 2], [3, 4]])
    y = np.array([[5, 6], [7, 8]])
    print("hstack:\\n", np.hstack([x, y]))
    print("vstack:\\n", np.vstack([x, y]))
    print("stack (new axis=0) shape:", np.stack([x, y]).shape)
    print("uneven array_split(7, 3):", [p.tolist() for p in np.array_split(np.arange(7), 3)])`,
          },
        ],
      }
    ),

    makeNpLesson(
      'ds-numpy-indexing-broadcast',
      3,
      'Indexing, Fancy/Boolean Masks & Broadcasting Rules',
      'Masking & Broadcasting',
      '2D slicing, fancy row/col picks, compound boolean masks, np.where positions, and interactive broadcasting across mismatched shapes.',
      {
        sectionLabel: 'NumPy',
        notebookPath: '02_DataScience/02_NumpyPython/02_numpy_advanced.ipynb',
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Boolean masking replaces messy Python if-loops with fast array expressions — combine conditions with `&` (AND), `|` (OR), and `~` (NOT), always wrapping each clause in parentheses.',
          'Broadcasting lets NumPy combine arrays of different shapes without copying RAM: align shapes from RIGHT to LEFT — two dimensions match if they are equal OR one of them is 1.',
        ],
        widget: 'numpy-broadcast',
        codeExamples: [
          {
            filename: 'indexing_broadcast.py',
            label: 'Fancy, Boolean & Broadcasting',
            snippet: `import numpy as np

if __name__ == "__main__":
    grid = np.arange(1, 25).reshape(6, 4)
    print("Slice rows 1:4, cols ::2:\\n", grid[1:4, ::2])
    print("Fancy rows [0, 2, 5]:\\n", grid[[0, 2, 5]])

    # Compound boolean mask (parentheses required!)
    evens_gt_10 = grid[(grid > 10) & (grid % 2 == 0)]
    not_div_7 = grid[grid % 7 != 0]
    print("Even & >10:", evens_gt_10.tolist())
    print("Not div by 7 count:", len(not_div_7))

    # np.where: ternary replacement OR (row, col) match indices
    rows, cols = np.where(grid > 20)
    print("Positions > 20:", list(zip(rows.tolist(), cols.tolist())))
    print("Label >12 -> Hi/Lo:\\n", np.where(grid[:2] > 12, "Hi", "Lo"))

    # Broadcasting: scale each row by a different factor using (3, 1) column vector
    data = np.array([[10, 20, 30], [10, 20, 30], [10, 20, 30]])
    weights = np.array([[1], [2], [0.5]])
    print("Row-scaled:\\n", data * weights)`,
          },
        ],
      }
    ),

    makeNpLesson(
      'ds-numpy-ml-formulas-nan',
      4,
      'ML Math Formulas (Sigmoid, Softmax, MSE, Cross-Entropy), NaN & Meshgrids',
      'ML Formulas, NaN & Grids',
      'Translate core ML activation and loss equations straight into vectorized NumPy, guard against NaN safely, and evaluate 2D surfaces with np.meshgrid.',
      {
        sectionLabel: 'NumPy',
        notebookPaths: [{ label: 'Advanced NumPy', path: '02_DataScience/02_NumpyPython/02_numpy_advanced.ipynb' }, { label: 'Advanced Tasks', path: '02_DataScience/02_NumpyPython/Task_02_NumPy_Adv.ipynb' }],
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Every neural network loss and activation function is just a few lines of vectorized NumPy — no slow Python loops needed. Remember to clip probabilities away from 0 and 1 before taking np.log() so you never trigger log(0) = -inf.',
        ],
        table: {
          headers: ['Formula', 'NumPy Expression', 'ML Role'],
          rows: [
            ['Sigmoid', '1 / (1 + np.exp(-x))', 'Binary probability in (0, 1)'],
            ['Softmax (stable)', 'e = np.exp(z - z.max()); e / e.sum()', 'Multi-class probabilities summing to 1'],
            ['MSE', 'np.mean((y - y_hat) ** 2)', 'Regression squared error loss'],
            ['Binary Cross-Entropy', '-np.mean(y*log(p) + (1-y)*log(1-p))', 'Binary classification loss'],
            ['Categorical CE', '-np.sum(y_oh * np.log(p))', 'Multi-class classification loss'],
          ],
        },
        codeExamples: [
          {
            filename: 'numpy_ml_losses_nan.py',
            label: 'Activations, Losses, NaN & Meshgrid',
            snippet: `import numpy as np

def sigmoid(x: np.ndarray) -> np.ndarray:
    return 1.0 / (1.0 + np.exp(-x))

def softmax(logits: np.ndarray) -> np.ndarray:
    shifted = logits - np.max(logits)  # prevents exp overflow!
    exps = np.exp(shifted)
    return exps / exps.sum()

def mse(y: np.ndarray, y_hat: np.ndarray) -> float:
    return float(np.mean((y - y_hat) ** 2))

def binary_cross_entropy(y: np.ndarray, p: np.ndarray) -> float:
    p_clip = np.clip(p, 1e-12, 1 - 1e-12)
    return float(-np.mean(y * np.log(p_clip) + (1 - y) * np.log(1 - p_clip)))

def categorical_cross_entropy(y_onehot: np.ndarray, probs: np.ndarray) -> float:
    return float(-np.sum(y_onehot * np.log(np.clip(probs, 1e-12, 1.0))))

if __name__ == "__main__":
    raw = input("Logits (default 2.0,1.0,0.1): ").strip() or "2.0,1.0,0.1"
    z = np.array([float(v) for v in raw.split(",")])
    print("Sigmoid:", np.round(sigmoid(z), 3))
    print("Softmax:", np.round(softmax(z), 3), "sum=", softmax(z).sum().round(3))

    y_true = np.array([1, 0, 1, 0])
    p_pred = np.array([0.9, 0.2, 0.8, 0.1])
    print("MSE:", round(mse(y_true, p_pred), 4), "| BCE:", round(binary_cross_entropy(y_true, p_pred), 4))
    print("CCE:", round(categorical_cross_entropy(np.array([0, 0, 1, 0]), np.array([0.05, 0.1, 0.8, 0.05])), 4))

    # Missing values with np.nan
    arr = np.array([10.0, np.nan, 30.0, np.nan, 50.0])
    print("Without NaNs:", arr[~np.isnan(arr)], "| nanmean:", np.nanmean(arr))

    # Meshgrid surface evaluation
    gx, gy = np.meshgrid(np.linspace(-2, 2, 5), np.linspace(-2, 2, 5))
    surface = gx**2 + gy**2
    print("Meshgrid shape:", surface.shape, "| min/max:", surface.min(), surface.max())`,
          },
        ],
      }
    ),

    makeNpLesson(
      'ds-numpy-tricks-tasks',
      5,
      'Essential NumPy Tricks & Practice Challenges',
      'Tricks & Practice Tasks',
      'All high-frequency utilities (unique, argmax, percentile, histogram, corrcoef, isin, flip, tile vs repeat, set ops, allclose) plus solved practice challenges.',
      {
        sectionLabel: 'NumPy',
        notebookPaths: [{ label: 'NumPy Tricks', path: '02_DataScience/02_NumpyPython/03_numpy_tricks.ipynb' }, { label: 'Tricks Tasks', path: '02_DataScience/02_NumpyPython/task_03_NumPy_Tricks.ipynb' }],
        difficulty: 'Intermediate',
        readTime: '6 min read',
        leadParagraphs: [
          'This cheat-sheet page bundles NumPy’s everyday power utilities — knowing these replaces dozens of manual Python loops during EDA, preprocessing, and coding interviews.',
        ],
        table: {
          headers: ['Utility', 'What It Does', 'Common Watch-Out'],
          rows: [
            ['np.sort / argmax / argmin', 'Sort values or return peak index', 'Use axis=0/1 on 2D arrays; returns first tie'],
            ['np.unique(a, return_counts=True)', 'Distinct sorted values + counts', 'Fast frequency check without pandas'],
            ['np.expand_dims / swapaxes', 'Add batch dim or reorder axes', 'Essential before feeding CNNs/Transformers'],
            ['np.repeat vs np.tile', 'repeat duplicates elements; tile repeats whole array', '[1,2] -> repeat:[1,1,2,2] · tile:[1,2,1,2]'],
            ['np.isin / union1d / intersect1d / setdiff1d', 'Fast membership & set algebra', 'Returns sorted unique 1D arrays'],
            ['np.allclose vs np.array_equal', 'Float tolerance check vs exact match', 'Never use == on floating-point outputs!'],
          ],
        },
        codeExamples: [
          {
            filename: 'numpy_tricks_full.py',
            label: 'All 23 Tricks + Solved Tasks',
            snippet: `import numpy as np

if __name__ == "__main__":
    a = np.array([15, 42, 7, 42, 88, 15, 3, 60])
    print("sorted:", np.sort(a), "| flipped:", np.flip(a))
    vals, cnts = np.unique(a, return_counts=True)
    print("unique:", dict(zip(vals.tolist(), cnts.tolist())))
    print("argmax/min:", np.argmax(a), np.argmin(a), "| nonzero:", np.count_nonzero(a))
    print("percentile 25/50/75:", np.percentile(a, [25, 50, 75]))
    print("histogram counts:", np.histogram(a, bins=[0, 25, 50, 100])[0])
    print("isin [7, 88]:", a[np.isin(a, [7, 88])])
    print("clip 10..50:", np.clip(a, 10, 50))
    print("corrcoef:\\n", np.round(np.corrcoef([1, 2, 3, 4], [2, 4, 5, 8]), 3))

    # Set ops & expand_dims / swapaxes
    s1, s2 = np.array([1, 2, 3]), np.array([2, 3, 4])
    print("union/intersect/diff:", np.union1d(s1, s2), np.intersect1d(s1, s2), np.setdiff1d(s1, s2))
    print("expand_dims shape:", np.expand_dims(s1, axis=0).shape)
    print("swapaxes (2,3,4)->(4,3,2):", np.swapaxes(np.zeros((2, 3, 4)), 0, 2).shape)

    # allclose vs array_equal
    print("allclose float:", np.allclose([0.1 + 0.2], [0.3]), "| exact:", np.array_equal([0.1 + 0.2], [0.3]))

    # Practice Tasks: repeat+tile pattern, Nth largest, flatten jagged, rows > X
    base = np.array([1, 2, 3])
    print("Task repeat+tile:", np.concatenate([np.repeat(base, 3), np.tile(base, 3)]))
    arr = np.array([12, 34, 40, 7, 1, 0])
    k = int(input("Find k-th largest (1-6, default 3): ").strip() or "3")
    print(f"{k}-th largest in {arr.tolist()}:", np.sort(arr)[-k])
    mat = np.array([[1, 5, 2], [9, 0, 3], [2, 4, 1]])
    print("Rows containing value > 4:", np.where(np.any(mat > 4, axis=1))[0].tolist())
    # Calendar dates helper
    print("Sample dates:", np.arange("2026-12-01", "2026-12-04", dtype="datetime64[D]"))`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'NumPy Array Manipulation Routines', url: 'https://numpy.org/doc/stable/reference/routines.array-manipulation.html' },
        ],
      }
    ),
  ],
};
