import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'complexity.py', snippet: '' };

function makeTcLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'pydsa-time-complexity',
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

export const PYTHON_DSA_TIME_COMPLEXITY_MODULE: Module = {
  id: 'pydsa-time-complexity',
  order: 1,
  title: 'Time & Space Complexity',
  shortTitle: 'Time Complexity',
  description: 'Big O notation, auxiliary space & recursion stacks, simplification rules, Best/Worst/Average vs O/Ω/Θ, recurrence relations, recursion trees, substitution, iterative expansion, and Master Theorem recognition.',
  tone: 'amber',
  lessons: [
    makeTcLesson('tc-bigo-mindset', 1, 'Big O Notation & Complexity Mindset', 'Big O Mindset', 'Measure how operation count grows as input size n scales—independently of CPU or benchmarks.', {
      sectionLabel: 'Time & Space Complexity · Part I',
      difficulty: 'Beginner',
      readTime: '2 min read',
      leadParagraphs: [
        'An algorithm can work perfectly on small inputs and still become too slow or memory-heavy when the input becomes large. Complexity analysis predicts that scaling without depending on one machine or one benchmark.',
        'Big O describes how performance changes as input size n grows—not exact milliseconds.',
      ],
      table: {
        headers: ['Big O Focuses On', 'Big O Does Not Tell You'],
        rows: [
          ['Input size n & large-n growth trend', 'Exact milliseconds on a laptop'],
          ['Machine-independent behavior', 'CPU-specific instruction speed'],
          ['Comparing scaling across algorithms', 'Constant-factor differences or tiny-input details'],
        ],
      },
      diagram: {
        caption: 'Ask these five questions before guessing any O(...) bound.',
        steps: [
          { id: 'n', label: 'What is n?', sublabel: 'input size(s)', detail: 'Identify whether one or multiple independent inputs drive runtime.', tone: 'stone' },
          { id: 'rep', label: 'What repeats?', sublabel: 'loop or shrink', detail: 'Check whether work runs sequentially, nested, or halves each step.', tone: 'sky' },
          { id: 'mem', label: 'Live memory?', sublabel: 'aux + stack', detail: 'Count newly created structures plus max recursion depth.', tone: 'amber' },
          { id: 'rec', label: 'Any recursion?', sublabel: 'write T(n)', detail: 'Express subproblem count, shrinking factor, and combine work.', tone: 'lavender' },
        ],
      },
      callout: {
        kind: 'note',
        title: 'Interview Expectation',
        body: 'For most coding-interview problems, state both time complexity and auxiliary space complexity, then justify each directly from the structure of your solution.',
      },
      docLinks: [
        { source: 'Reference', label: 'Python Wiki — TimeComplexity', url: 'https://wiki.python.org/moin/TimeComplexity' },
      ],
    }),
    makeTcLesson('tc-growth-ladder', 2, 'The Complexity Growth Ladder', 'Growth Ladder', 'Compare O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!) interactively as n scales.', {
      sectionLabel: 'Time & Space Complexity · Part I',
      difficulty: 'Beginner',
      readTime: '3 min read',
      leadParagraphs: [
        'From slowest-growing to fastest-growing: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!). The key interview skill is explaining why your code lands in one class.',
      ],
      widget: 'big-o-growth',
      table: {
        headers: ['Class', 'Name', 'When n Doubles', 'Mental Picture', 'Example'],
        rows: [
          ['O(1)', 'Constant', 'Work stays fixed', 'Fixed work', 'List index access'],
          ['O(log n)', 'Logarithmic', '+~1 level', 'Repeated shrinking', 'Binary search'],
          ['O(n)', 'Linear', 'Work doubles', 'One pass', 'Single scan'],
          ['O(n log n)', 'Linearithmic', 'Slightly > 2×', 'log levels × n work', 'Merge sort'],
          ['O(n²)', 'Quadratic', '~4× work', 'All/most pairs', 'Nested pair loop'],
          ['O(2ⁿ)', 'Exponential', 'Explodes rapidly', '2 branches per item', 'All subsets'],
          ['O(n!)', 'Factorial', 'Multiplies by n+1', 'All arrangements', 'All permutations'],
        ],
      },
      callout: {
        kind: 'worked',
        title: 'Growth snapshot (n = 10 → 100 → 1,000)',
        body: 'O(log₂n): ≈3 → ≈7 → ≈10 · O(n): 10 → 100 → 1,000 · O(n log₂n): ≈33 → ≈700 → ≈10,000 · O(n²): 100 → 10,000 → 1,000,000.',
      },
    }),
    makeTcLesson('tc-fast-classes', 3, 'O(1), O(log n), O(n) & O(n log n)', 'O(1) to O(n log n)', 'Recognize constant access, halving loops, single scans, and divide-and-combine sorting.', {
      sectionLabel: 'Time & Space Complexity · Part I',
      difficulty: 'Beginner',
      readTime: '3 min read',
      leadParagraphs: [
        'Scalable production algorithms almost always live in O(1), O(log n), O(n), or O(n log n). Spot each pattern directly from how the input shrinks or scans.',
      ],
      checklist: [
        { label: 'O(1) Constant', body: 'Direct index lookup, fixed arithmetic, or constant assignments—does not grow with n.' },
        { label: 'O(log n) Logarithmic', body: 'Each step discards a constant fraction (usually half): n → n/2 → n/4 → … → 1.' },
        { label: 'O(n) Linear', body: 'Visits every element once (find max, sum, linked-list print). On graphs/trees, express using relevant node/edge measures.' },
        { label: 'O(n log n) Linearithmic', body: 'Repeated halving gives ~log n levels, and each level touches n total elements (Merge Sort).' },
      ],
      table: {
        headers: ['Input Size n', 'Approx. Max Halving Steps (log₂n)'],
        rows: [
          ['8', '3'],
          ['1,000', '10'],
          ['1,000,000', '20'],
          ['1,000,000,000', '30'],
        ],
      },
      code: {
        filename: 'fast_classes.py',
        snippet: `def value_at(values: list[int], idx: int) -> int:
    return values[idx]  # O(1)

def locate(arr: list[int], key: int) -> int:
    lo, hi = 0, len(arr) - 1
    while lo <= hi:  # O(log n)
        mid = lo + (hi - lo) // 2
        if arr[mid] == key:
            return mid
        if arr[mid] < key:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
        note: 'Python examples adapted from the notes—every halving cuts the remaining range cleanly in half.',
      },
    }),
    makeTcLesson('tc-slow-classes', 4, 'O(n²), O(2ⁿ) & O(n!) Growth', 'O(n²), O(2ⁿ) & O(n!)', 'Spot nested pair work, subset branching, and permutation explosions before they time out.', {
      sectionLabel: 'Time & Space Complexity · Part I',
      difficulty: 'Beginner',
      readTime: '2 min read',
      leadParagraphs: [
        'Quadratic algorithms touch pairs of elements (n(n−1)/2 = Θ(n²)). Exponential (2ⁿ) and factorial (n!) algorithms branch across subsets or arrangements and only work for small inputs unless pruned or memoized.',
      ],
      table: {
        headers: ['Input Size', 'O(n²) Pairs', 'O(2ⁿ) Subsets', 'O(n!) Permutations'],
        rows: [
          ['n = 5', '10', '32', '120'],
          ['n = 10', '45', '1,024', '3,628,800'],
          ['n = 15', '105', '32,768', '1,307,674,368,000'],
          ['n = 20', '190', '1,048,576', 'astronomical'],
          ['n = 30', '435', '1,073,741,824', 'astronomical'],
          ['n = 1,000', '≈500,000', '—', '—'],
          ['n = 10,000', '≈50,000,000', '—', '—'],
        ],
      },
      callout: {
        kind: 'warning',
        title: 'Brute-Force Warning',
        body: 'Exponential and factorial solutions are practical only for tiny inputs unless memoization, dynamic programming, or pruning eliminates redundant work.',
      },
      code: {
        filename: 'pair_work.py',
        snippet: `def pair_product_sum(nums: list[int]) -> int:
    total = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            total += nums[i] * nums[j]
    return total  # n(n-1)/2 pairs -> Theta(n^2)`,
        note: 'Even though the inner loop shrinks each iteration, the total triangle of pairs is still Θ(n²).',
      },
    }),
    makeTcLesson('tc-space-complexity', 5, 'Auxiliary Space & Recursion Call Stack', 'Space & Stack Memory', 'Count newly allocated collections plus active recursion depth—never ignore call-stack frames.', {
      sectionLabel: 'Time & Space Complexity · Part I',
      difficulty: 'Beginner',
      readTime: '2 min read',
      leadParagraphs: [
        'Auxiliary space measures extra memory created beyond the input itself: temporary lists, dicts, sets, queues, matrices, and active recursive call-stack frames.',
      ],
      table: {
        headers: ['Space Class', 'Example', 'Why'],
        rows: [
          ['O(1)', 'Track one running max', 'Fixed number of variables'],
          ['O(log n)', 'Recursive binary search', 'Max call depth is log₂n'],
          ['O(n)', 'Filter evens into a new list', 'Even n/2 items is Θ(n)'],
          ['O(n²)', 'n × n matrix / DP table', 'Stored entries grow quadratically'],
        ],
      },
      checklist: [
        { label: 'Balanced tree DFS', body: 'Height h = O(log n) → O(log n) stack space.' },
        { label: 'Skewed tree DFS', body: 'Height h = O(n) → O(n) stack space.' },
        { label: 'Naive recursive Fibonacci', body: 'Exponential O(2ⁿ) time, yet only O(n) stack space because one root-to-leaf path lives at a time.' },
      ],
    }),
    makeTcLesson('tc-simplification-rules', 6, '4 Rules for Simplifying Big O', 'Simplification Rules', 'Add sequential work, multiply nested work, drop constants & lower terms—but never merge independent variables.', {
      sectionLabel: 'Time & Space Complexity · Part I',
      difficulty: 'Beginner',
      readTime: '2 min read',
      leadParagraphs: [
        'Break code into logical blocks, assign each block a bound, then combine cleanly using these four algebraic rules.',
      ],
      table: {
        headers: ['Rule', 'Example Expression', 'Simplified Result'],
        rows: [
          ['1. Add sequential', 'O(m) then O(n²)', 'O(m + n²) (O(n²) only if m = n)'],
          ['2. Multiply nested', 'Outer n × inner m', 'O(n · m)'],
          ['3. Drop constants', 'O(2n²), O(5n + 100), O(n/3), O(12 log n)', 'O(n²), O(n), O(n), O(log n)'],
          ['4. Drop lower-order', 'O(n² + n + 100), O(n³ + n² + n)', 'O(n²), O(n³)'],
        ],
      },
      callout: {
        kind: 'warning',
        title: 'Do Not Drop Independent Variables',
        body: 'O(m + n²) cannot simplify to O(n²) when m and n come from independent inputs. Only drop lower-order terms sharing the same growth variable.',
      },
    }),
    makeTcLesson('tc-cases-and-bounds', 7, 'Best, Worst, Average vs O, Ω & Θ', 'Cases vs O / Ω / Θ', 'Cases name which input scenario you analyze; O, Ω, and Θ name upper, lower, and tight mathematical bounds.', {
      sectionLabel: 'Time & Space Complexity · Part II',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: [
        'Big O is NOT synonymous with worst case. Best/Worst/Average select the input scenario; O, Ω, and Θ describe asymptotic mathematical bounds that can apply to any of those cases.',
      ],
      table: {
        headers: ['Concept', 'Question Answered'],
        rows: [
          ['Best / Worst / Average', 'Which kind of input scenario are we analyzing?'],
          ['O(f(n))', 'What upper bound describes the growth?'],
          ['Ω(f(n))', 'What lower bound describes the growth?'],
          ['Θ(f(n))', 'What tight asymptotic bound describes the growth?'],
        ],
      },
      checklist: [
        { label: 'Why worst case often leads', body: 'Gives a reliable ceiling for SLAs, adversarial inputs, and capacity planning.' },
        { label: 'Strong interview phrasing', body: '“In the worst case, this algorithm takes Θ(n), so it is also O(n) and Ω(n) for that case.”' },
      ],
    }),
    makeTcLesson('tc-case-analysis', 8, 'Case Analysis: Search & Sorting', 'Search & Sort Cases', 'Compare Best, Average, and Worst behavior for Linear Search, Binary Search, Bubble Sort (early exit), and Quick Sort.', {
      sectionLabel: 'Time & Space Complexity · Part II',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'Two inputs of identical size n can trigger dramatically different runtimes depending on ordering or pivot balance.',
      ],
      table: {
        headers: ['Algorithm', 'Best Case', 'Average Case', 'Worst Case', 'Key Reason'],
        rows: [
          ['Linear Search', 'Θ(1) (first)', 'Θ(n) (~n/2)', 'Θ(n) (last/absent)', 'Expected (n+1)/2 if uniformly present'],
          ['Binary Search', 'Θ(1) (first mid)', 'Θ(log n)', 'Θ(log n)', 'Requires sorted/monotonic space'],
          ['Bubble Sort (early exit)', 'O(n) (sorted)', 'O(n²)', 'O(n²)', 'Stops after 1 pass when no swaps occur'],
          ['Quick Sort', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n²)', 'Worst pivot splits (n−1, 0): T(n−1)+Θ(n)'],
        ],
      },
      callout: {
        kind: 'note',
        title: 'Quick Sort Interview Answer',
        body: 'Never give only one number for Quick Sort. State best Θ(n log n), average Θ(n log n), worst Θ(n²), and explain how balanced vs maximally unbalanced partitions drive the difference.',
      },
    }),
    makeTcLesson('tc-recurrences', 9, 'Recurrence Relations & Solving Methods', 'Recurrences & Trees', 'Translate recursive code into T(n) = aT(n/b) + f(n) and solve via recursion trees, substitution, or iterative expansion.', {
      sectionLabel: 'Time & Space Complexity · Part III',
      difficulty: 'Intermediate',
      readTime: '4 min read',
      leadParagraphs: [
        'A recurrence relation is a cost equation for recursion—just like Fibonacci F(n) = F(n−1) + F(n−2). In divide-and-conquer form T(n) = aT(n/b) + f(n): a = subproblem count, b = shrink factor, f(n) = work outside recursion.',
      ],
      widget: 'recursion-tree',
      table: {
        headers: ['Algorithm / Pattern', 'Recurrence', 'Result', 'Why'],
        rows: [
          ['Binary Search', 'T(n) = T(n/2) + Θ(1)', 'Θ(log n)', 'One half survives'],
          ['Merge Sort', 'T(n) = 2T(n/2) + Θ(n)', 'Θ(n log n)', 'Two halves + linear merge'],
          ['Balanced Quick Sort', 'T(n) = 2T(n/2) + Θ(n)', 'Θ(n log n)', 'Equal partition shape'],
          ['Unbalanced Quick Sort', 'T(n) = T(n−1) + Θ(n)', 'Θ(n²)', 'Arithmetic series n+(n−1)+…+1'],
          ['Tower of Hanoi', 'T(n) = 2T(n−1) + Θ(1)', 'Θ(2ⁿ)', 'Two branches on n−1'],
        ],
      },
      checklist: [
        { label: 'Recursion Tree', body: 'Calculate total work per level first (e.g., 2×n/2 = n), then multiply/sum across log₂n levels.' },
        { label: 'Substitution (Induction)', body: 'Guess O(n log n) → check base case (use n=2 since log 1 = 0!) → assume for n/2 → show T(n) ≤ cn log n − n(c−1) ≤ cn log n for c > 1.' },
        { label: 'Iterative Expansion', body: 'For subtraction forms like T(n−1)+n, expand the single chain into T(1) + (2+…+n) = Θ(n²).' },
      ],
    }),
    makeTcLesson('tc-master-cheatsheet', 10, 'Master Theorem Recognition & Final Cheat Sheet', 'Master Theorem & Sheet', 'Convert any recursive function into T(n), recognize aT(n/b)+f(n), avoid common mistakes, and review the 30-second checklist.', {
      sectionLabel: 'Time & Space Complexity · Summary',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'For T(n) = aT(n/b) + f(n), identify a (recursive calls), b (shrink factor), and f(n) (outside work) to recognize standard Master-Theorem shapes. (These notes focus on shape recognition rather than separate case formulas.)',
      ],
      table: {
        headers: ['Step', 'Question When Reading Recursive Code', 'Merge Sort Example'],
        rows: [
          ['1', 'What is the input size?', 'n elements'],
          ['2', 'How many recursive calls?', '2'],
          ['3', 'What size is each call?', 'n/2'],
          ['4', 'What work happens outside recursion?', 'Θ(n) merge'],
          ['5', 'What is the base case?', 'Constant-size input'],
          ['6', 'Write recurrence', 'T(n) = 2T(n/2) + Θ(n)'],
          ['7', 'Solve it', 'Θ(n log n)'],
        ],
      },
      checklist: [
        { label: 'Mistake · Ignoring outside work', body: 'Always include partitioning, copying, or merging inside f(n).' },
        { label: 'Mistake · Call count vs depth', body: '2 calls per node does not mean depth 2; sum total work at each tree level.' },
        { label: 'Mistake · Subtraction forms', body: 'Use iterative expansion + arithmetic series for T(n−1), not divide-and-conquer.' },
        { label: '30-Second Checklist', body: '1) Input size(s) · 2) Iterations/calls · 3) Add sequential · 4) Multiply nested · 5) Drop constants/lower terms · 6) Track aux space & stack depth · 7) Write T(n) if recursive · 8) Label best/avg/worst if asked.' },
      ],
      callout: {
        kind: 'note',
        title: 'Final Mental Model',
        body: 'Big O tells you how resource usage scales. Best / Worst / Average tells you which input scenario you are considering. O / Ω / Θ tells you the bound type. Recurrences turn recursive structure into equations you can solve.',
      },
    }),
    makeTcLesson('tc-constraints-mapping', 11, 'Reading Constraints → Safe Big-O', 'Constraints → Big-O', 'Translate input size limits directly into survivable time complexities and matching algorithm families.', {
      sectionLabel: 'Time Complexity & Constraints · Part II',
      difficulty: 'Intermediate',
      readTime: '3 min read',
      leadParagraphs: [
        'A problem’s constraints are the single biggest clue for choosing the right approach. Big-O tells you how cost grows; the constraint tells you whether that growth survives the time and memory limits.',
        'The right interview question is never “what is best in theory?” — it is “given this n, what complexity runs in time?”',
      ],
      widget: 'constraint-picker',
      table: {
        headers: ['Constraint on n', 'Max Acceptable Complexity', 'Typical Approaches'],
        rows: [
          ['n ≤ 10–15', 'O(2ⁿ), O(n!)', 'Backtracking, bitmask DP, brute force'],
          ['n ≤ 20–25', 'O(2ⁿ) with pruning', 'Backtracking + memoization, meet in the middle'],
          ['n ≤ 500', 'O(n³)', 'Triple nested loops, Floyd–Warshall'],
          ['n ≤ 5,000', 'O(n²)', '2D DP, nested loops'],
          ['n ≤ 100,000', 'O(n log n)', 'Sorting, binary search, heap, merge sort'],
          ['n ≤ 10,000,000', 'O(n)', 'Hash map, prefix sum, sliding window, two pointers'],
          ['n > 10⁸', 'O(log n) or O(1)', 'Binary search, math, bit manipulation'],
        ],
      },
    }),
    makeTcLesson('tc-feasibility-thresholds', 12, 'Operation Thresholds & Value Domains', 'Feasibility & Scale', 'Use ~10⁵–10⁸ rough operation thresholds and small value domains to spot feasible solutions instantly.', {
      sectionLabel: 'Time Complexity & Constraints · Part II',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: [
        'You do not need exact CPU math in an interview—just a reliable sense of scale across ~10⁵ (fine) → ~10⁶ (often fine) → ~10⁷ (tight) → ~10⁸ (borderline) → ~10⁹ (usually too slow).',
      ],
      table: {
        headers: ['Worked Case', 'Approx. Operations', 'Verdict'],
        rows: [
          ['n = 100,000 · O(n)', '100,000', 'Fine'],
          ['n = 100,000 · O(n log n)', '~1,700,000 (10⁵ × 17)', 'Fine'],
          ['n = 100,000 · O(n²)', '10,000,000,000', 'Too slow'],
          ['n = 2,000 · O(n²)', '4,000,000', 'Often okay'],
          ['n = 2,000 · O(n³)', '8,000,000,000', 'Usually too slow'],
          ['n = 20 · O(2ⁿ)', '~1,000,000', 'Okay'],
        ],
      },
      callout: {
        kind: 'note',
        title: 'Watch the Value Domain Too',
        body: 'Even if n is huge, a small range of values unlocks counting sort, frequency arrays, or bucket techniques—because the value domain becomes the real constraint.',
      },
    }),
    makeTcLesson('tc-time-space-workflow', 13, 'Time + Space Together & 5-Step Interview Workflow', '5-Step Workflow', 'Follow one repeatable constraint-first sequence and justify both time and memory aloud.', {
      sectionLabel: 'Time Complexity & Constraints · Part II',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: [
        'A solution can fit comfortably within the time limit and still fail on memory. Consider auxiliary space, in-place options, and safe recursion depth alongside runtime.',
      ],
      diagram: {
        caption: 'Run this exact 5-step sequence on every interview problem before typing code.',
        steps: [
          { id: 's1', label: '1. Read constraints', sublabel: 'n, range, memory', detail: 'Note n, value domain, query count, sortedness, and update frequency.', tone: 'stone' },
          { id: 's2', label: '2. Rule out bad Big-O', sublabel: 'drop O(n²) / O(2ⁿ)', detail: 'Eliminate dead-on-arrival classes immediately from n.', tone: 'coral' },
          { id: 's3', label: '3. Target complexity', sublabel: 'O(n) / O(n log n)', detail: 'Pick the clean survivable target class.', tone: 'sky' },
          { id: 's4', label: '4. Choose pattern', sublabel: 'hash / BS / DP', detail: 'Select sorting, hashing, prefix sum, sliding window, heap, or graph.', tone: 'amber' },
          { id: 's5', label: '5. Re-check space', sublabel: 'aux + stack', detail: 'Verify frequency array vs map, in-place possibility, and recursion safety.', tone: 'sage' },
        ],
      },
      table: {
        headers: ['Weak Answer', 'Strong Interview Answer'],
        rows: [
          ['“It is O(n log n).”', '“Since n can reach 10⁵, O(n²) won’t scale. I’m using a hash map in one pass for O(n) time, which fits safely.”'],
        ],
      },
    }),
    makeTcLesson('tc-mistakes-template', 14, 'Common Constraint Mistakes & Spoken Template', 'Mistakes & Template', 'Avoid the 5 classic traps and deliver a crisp constraint-first explanation in every interview.', {
      sectionLabel: 'Time Complexity & Constraints · Summary',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: [
        'Interviewers want to hear your reasoning process—why your complexity fits the constraint and why slower alternatives fail.',
      ],
      checklist: [
        { label: 'Mistake 1 · Ignoring constraints', body: 'Using O(n²) or O(2ⁿ) on a huge input even when logic is correct.' },
        { label: 'Mistake 2 · Assuming O(n²) is always bad', body: 'When n ≤ 1,000, a clean O(n²) solution is often completely fine.' },
        { label: 'Mistake 3 · Over-optimizing early', body: 'If a simple O(n log n) approach fits comfortably, you don’t need a risky O(n) trick.' },
        { label: 'Mistake 4 · Forgetting space', body: 'Fast algorithms still fail when matrices, caches, or deep stacks exceed memory limits.' },
        { label: 'Mistake 5 · Raw Big-O with no context', body: 'Always connect the bound back to the input limit out loud.' },
      ],
      callout: {
        kind: 'worked',
        title: 'Ready-to-Use Spoken Template',
        body: '“I always start with constraints. They tell me the maximum complexity I can afford. If n is around 10⁵, I avoid O(n²) and think about hashing, sorting, two pointers, or binary search. If n is around 20, exponential backtracking may be acceptable. Then I calculate complexity from loops, recursion depth, and sequential vs nested work—and check space too, because memory can bottleneck even when time is fine.”',
      },
    }),
  ],
};
