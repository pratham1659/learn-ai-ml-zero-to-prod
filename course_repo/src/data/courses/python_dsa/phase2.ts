import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'pattern.py', snippet: '' };

function makeDsa2Lesson(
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

export const PYTHON_DSA_PHASE2_MODULES: Module[] = [
  {
    id: 'pydsa-stacks-heaps-trie',
    order: 5,
    title: 'Stacks, Heaps & Trie',
    shortTitle: 'Stacks, Heaps & Trie',
    description: 'Solve next-greater spans with Monotonic Stacks, Top-K streams with Python heapq, and prefix lookups with Tries.',
    tone: 'sky',
    lessons: [
      makeDsa2Lesson('pydsa-stacks-heaps-trie', 'dsa-monotonic-stack', 1, 'Monotonic Stack', 'Monotonic Stack', 'Keep stack values strictly increasing or decreasing—pop items the moment a new element resolves their boundary.', {
        sectionLabel: 'Stacks & Queues',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'Use it when you need next greater or next smaller elements, spans, or boundary information.',
        ],
        widget: 'monotonic-stack',
        checklist: [
          { label: 'Recognition clues', body: 'next greater, next smaller, previous greater, span, histogram, temperature, visible element.' },
          { label: 'Core idea', body: 'Maintain a stack whose values/indices stay monotonic; pop elements when the current value resolves their answer.' },
          { label: 'Interview tip', body: 'Before coding, say out loud why this pattern fits and what makes brute force too slow.' },
        ],
        practiceLinks: [
          { num: '01', title: '739. Daily Temperatures', url: 'https://leetcode.com/problems/daily-temperatures/' },
          { num: '02', title: '496. Next Greater Element I', url: 'https://leetcode.com/problems/next-greater-element-i/' },
          { num: '03', title: '503. Next Greater Element II', url: 'https://leetcode.com/problems/next-greater-element-ii/' },
          { num: '04', title: '84. Largest Rectangle in Histogram', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
          { num: '05', title: '901. Online Stock Span', url: 'https://leetcode.com/problems/online-stock-span/' },
          { num: '06', title: '42. Trapping Rain Water', url: 'https://leetcode.com/problems/trapping-rain-water/' },
          { num: '07', title: '85. Maximal Rectangle', url: 'https://leetcode.com/problems/maximal-rectangle/' },
          { num: '08', title: '907. Sum of Subarray Minimums', url: 'https://leetcode.com/problems/sum-of-subarray-minimums/' },
          { num: '09', title: '316. Remove Duplicate Letters', url: 'https://leetcode.com/problems/remove-duplicate-letters/' },
          { num: '10', title: '402. Remove K Digits', url: 'https://leetcode.com/problems/remove-k-digits/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Docs — Lists as Stacks & Queues', url: 'https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks' },
        ],
      }),
      makeDsa2Lesson('pydsa-stacks-heaps-trie', 'dsa-heap-pq', 2, 'Heap / Priority Queue', 'Heap / Priority Queue', 'Keep only the K best candidates inside Python heapq instead of repeatedly sorting everything.', {
        sectionLabel: 'Heaps & Priority Queues',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Use it when you repeatedly need the smallest or largest element.',
        ],
        diagram: {
          caption: 'Python’s heapq is a min-heap; negate values to simulate a max-heap cleanly.',
          steps: [
            { id: 'p', label: 'Push candidate', sublabel: 'O(log k)', detail: 'Inserts new element while maintaining the heap property.', tone: 'stone' },
            { id: 't', label: 'Cap heap size k', sublabel: 'heappop if > k', detail: 'Evicts the weakest candidate to keep only Top-K items.', tone: 'amber' },
            { id: 'r', label: 'Peek best item', sublabel: 'O(1)', detail: 'heap[0] always holds the smallest (or negated largest) item.', tone: 'sage' },
          ],
        },
        checklist: [
          { label: 'Recognition clues', body: 'top k, kth largest/smallest, merge k sorted lists, schedule tasks, streaming median, repeated min/max.' },
          { label: 'Core idea', body: 'Keep only the most useful candidates in a min-heap or max-heap instead of repeatedly sorting everything.' },
        ],
        practiceLinks: [
          { num: '01', title: '215. Kth Largest Element in an Array', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
          { num: '02', title: '347. Top K Frequent Elements', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
          { num: '03', title: '23. Merge k Sorted Lists', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
          { num: '04', title: '295. Find Median from Data Stream', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
          { num: '05', title: '703. Kth Largest Element in a Stream', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
          { num: '06', title: '621. Task Scheduler', url: 'https://leetcode.com/problems/task-scheduler/' },
          { num: '07', title: '973. K Closest Points to Origin', url: 'https://leetcode.com/problems/k-closest-points-to-origin/' },
          { num: '08', title: '378. Kth Smallest Element in a Sorted Matrix', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/' },
          { num: '09', title: '373. Find K Pairs with Smallest Sums', url: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/' },
          { num: '10', title: '767. Reorganize String', url: 'https://leetcode.com/problems/reorganize-string/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Docs — heapq (Heap Queue Algorithm)', url: 'https://docs.python.org/3/library/heapq.html' },
        ],
      }),
      makeDsa2Lesson('pydsa-stacks-heaps-trie', 'dsa-trie', 3, 'Trie (Prefix Tree)', 'Trie (Prefix Tree)', 'Store strings character-by-character so autocomplete and prefix lookups run in O(word length).', {
        sectionLabel: 'Strings & Trees',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Use it when the problem involves prefixes, dictionary search, autocomplete, or many words sharing prefixes.',
        ],
        diagram: {
          caption: 'Shared prefixes reuse the exact same tree nodes instead of scanning every word.',
          steps: [
            { id: 'r', label: 'Root node', sublabel: 'children: dict', detail: 'Maps each next character directly to its child TrieNode.', tone: 'stone' },
            { id: 'p', label: 'Walk prefix', sublabel: 'O(len(prefix))', detail: 'Follows one dict hop per character for autocomplete lookups.', tone: 'sky' },
            { id: 'e', label: 'End marker', sublabel: 'is_word = True', detail: 'Distinguishes complete words ("app") from prefixes ("appl").', tone: 'lavender' },
          ],
        },
        checklist: [
          { label: 'Recognition clues', body: 'prefix, dictionary, autocomplete, word search, lexicographic tree.' },
          { label: 'Core idea', body: 'Represent strings character-by-character so prefix operations avoid scanning every word.' },
        ],
        practiceLinks: [
          { num: '01', title: '208. Implement Trie (Prefix Tree)', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
          { num: '02', title: '211. Design Add and Search Words', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
          { num: '03', title: '212. Word Search II', url: 'https://leetcode.com/problems/word-search-ii/' },
          { num: '04', title: '648. Replace Words', url: 'https://leetcode.com/problems/replace-words/' },
          { num: '05', title: '677. Map Sum Pairs', url: 'https://leetcode.com/problems/map-sum-pairs/' },
          { num: '06', title: '1268. Search Suggestions System', url: 'https://leetcode.com/problems/search-suggestions-system/' },
          { num: '07', title: '820. Short Encoding of Words', url: 'https://leetcode.com/problems/short-encoding-of-words/' },
          { num: '08', title: '421. Maximum XOR of Two Numbers', url: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/' },
          { num: '09', title: '472. Concatenated Words', url: 'https://leetcode.com/problems/concatenated-words/' },
          { num: '10', title: '745. Prefix and Suffix Search', url: 'https://leetcode.com/problems/prefix-and-suffix-search/' },
        ],
      }),
    ],
  },
  {
    id: 'pydsa-recursion-dp',
    order: 6,
    title: 'Recursion, Greedy & Dynamic Programming',
    shortTitle: 'Greedy, Backtrack & DP',
    description: 'Explore all branches with Backtracking, prove local choices with Greedy, and eliminate repeated work with Dynamic Programming.',
    tone: 'amber',
    lessons: [
      makeDsa2Lesson('pydsa-recursion-dp', 'dsa-backtracking', 1, 'Backtracking', 'Backtracking', 'Choose a candidate, recurse deeper, undo the choice, and prune invalid branches immediately.', {
        sectionLabel: 'Recursion & Search',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Use it when you need to explore all possible choices and undo them to try alternatives.',
        ],
        diagram: {
          caption: 'Prune branches the moment a constraint fails so you skip huge dead subtrees.',
          steps: [
            { id: 'ch', label: 'Choose', sublabel: 'append option', detail: 'Adds one valid candidate to the current partial path.', tone: 'stone' },
            { id: 'rc', label: 'Explore (recurse)', sublabel: 'deeper state', detail: 'Continues building until base case or constraint violation.', tone: 'sky' },
            { id: 'un', label: 'Undo (pop)', sublabel: 'restore state', detail: 'Reverts the mutation cleanly before trying the next branch.', tone: 'amber' },
          ],
          loopBack: { fromIndex: 2, toIndex: 0, label: 'next choice' },
        },
        checklist: [
          { label: 'Recognition clues', body: 'all combinations, all permutations, generate valid strings, choose / explore / undo, constraint satisfaction.' },
          { label: 'Core idea', body: 'Choose → recurse → undo. Prune branches as soon as they cannot produce a valid answer.' },
        ],
        practiceLinks: [
          { num: '01', title: '46. Permutations', url: 'https://leetcode.com/problems/permutations/' },
          { num: '02', title: '47. Permutations II', url: 'https://leetcode.com/problems/permutations-ii/' },
          { num: '03', title: '78. Subsets', url: 'https://leetcode.com/problems/subsets/' },
          { num: '04', title: '39. Combination Sum', url: 'https://leetcode.com/problems/combination-sum/' },
          { num: '05', title: '22. Generate Parentheses', url: 'https://leetcode.com/problems/generate-parentheses/' },
          { num: '06', title: '79. Word Search', url: 'https://leetcode.com/problems/word-search/' },
          { num: '07', title: '51. N-Queens', url: 'https://leetcode.com/problems/n-queens/' },
          { num: '08', title: '40. Combination Sum II', url: 'https://leetcode.com/problems/combination-sum-ii/' },
          { num: '09', title: '90. Subsets II', url: 'https://leetcode.com/problems/subsets-ii/' },
          { num: '10', title: '131. Palindrome Partitioning', url: 'https://leetcode.com/problems/palindrome-partitioning/' },
        ],
      }),
      makeDsa2Lesson('pydsa-recursion-dp', 'dsa-greedy', 2, 'Greedy', 'Greedy', 'Lock in the best local step whenever a clean invariant guarantees the global optimum stays reachable.', {
        sectionLabel: 'Optimization Algorithms',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Use it when local best choices can be proven to lead to a global best result.',
        ],
        checklist: [
          { label: 'Recognition clues', body: 'maximize/minimize, interval scheduling, minimum jumps, choose earliest finish time, optimize with sorting.' },
          { label: 'Core idea', body: 'Make the best safe local decision while maintaining the invariant that future choices remain feasible.' },
          { label: 'Watch out', body: 'Test a quick counterexample first—if a local pick can block a better global answer, switch to DP.' },
        ],
        practiceLinks: [
          { num: '01', title: '55. Jump Game', url: 'https://leetcode.com/problems/jump-game/' },
          { num: '02', title: '45. Jump Game II', url: 'https://leetcode.com/problems/jump-game-ii/' },
          { num: '03', title: '56. Merge Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
          { num: '04', title: '435. Non-overlapping Intervals', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
          { num: '05', title: '678. Valid Parenthesis String', url: 'https://leetcode.com/problems/valid-parenthesis-string/' },
          { num: '06', title: '134. Gas Station', url: 'https://leetcode.com/problems/gas-station/' },
          { num: '07', title: '122. Best Time to Buy and Sell Stock II', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/' },
          { num: '08', title: '763. Partition Labels', url: 'https://leetcode.com/problems/partition-labels/' },
          { num: '09', title: '406. Queue Reconstruction by Height', url: 'https://leetcode.com/problems/queue-reconstruction-by-height/' },
          { num: '10', title: '452. Min Number of Arrows to Burst Balloons', url: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/' },
        ],
      }),
      makeDsa2Lesson('pydsa-recursion-dp', 'dsa-dp', 3, 'Dynamic Programming', 'Dynamic Programming', 'Define state, transition, and base cases—then cache overlapping subproblems with memoization or tabulation.', {
        sectionLabel: 'Optimization Algorithms',
        difficulty: 'Advanced',
        readTime: '3 min read',
        leadParagraphs: [
          'Use it when a problem has overlapping subproblems and optimal substructure.',
        ],
        diagram: {
          caption: 'Every DP solution reduces to four clean steps—state first, code second.',
          steps: [
            { id: 'st', label: 'Define state', sublabel: 'dp[i] meaning', detail: 'State clearly what subproblem dp[i] or dp[i][j] answers.', tone: 'stone' },
            { id: 'tr', label: 'Transition', sublabel: 'take vs skip', detail: 'Express the state using smaller already-solved subproblems.', tone: 'sky' },
            { id: 'bs', label: 'Base cases', sublabel: 'stopping values', detail: 'Seed empty/zero answers before looping or recursing.', tone: 'amber' },
            { id: 'cm', label: 'Memo / Table', sublabel: '@cache or loop', detail: 'Save each solved state once to collapse exponential recursion.', tone: 'lavender' },
          ],
        },
        checklist: [
          { label: 'Recognition clues', body: 'count ways, maximize/minimize over choices, repeated subproblems, take or skip, path count, subsequence.' },
          { label: 'Core idea', body: 'Define a state, write its transition, set base cases, then memoize or tabulate.' },
        ],
        practiceLinks: [
          { num: '01', title: '70. Climbing Stairs', url: 'https://leetcode.com/problems/climbing-stairs/' },
          { num: '02', title: '198. House Robber', url: 'https://leetcode.com/problems/house-robber/' },
          { num: '03', title: '322. Coin Change', url: 'https://leetcode.com/problems/coin-change/' },
          { num: '04', title: '300. Longest Increasing Subsequence', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
          { num: '05', title: '1143. Longest Common Subsequence', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
          { num: '06', title: '416. Partition Equal Subset Sum', url: 'https://leetcode.com/problems/partition-equal-subset-sum/' },
          { num: '07', title: '139. Word Break', url: 'https://leetcode.com/problems/word-break/' },
          { num: '08', title: '213. House Robber II', url: 'https://leetcode.com/problems/house-robber-ii/' },
          { num: '09', title: '62. Unique Paths', url: 'https://leetcode.com/problems/unique-paths/' },
          { num: '10', title: '72. Edit Distance', url: 'https://leetcode.com/problems/edit-distance/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Docs — functools.cache', url: 'https://docs.python.org/3/library/functools.html#functools.cache' },
        ],
      }),
    ],
  },
];
