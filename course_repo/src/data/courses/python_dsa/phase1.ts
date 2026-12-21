import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'pattern.py', snippet: '' };

function makeDsaLesson(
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

export const PYTHON_DSA_PHASE1_MODULES: Module[] = [
  {
    id: 'pydsa-arrays-strings',
    order: 1,
    title: 'Arrays, Strings & Lists',
    shortTitle: 'Arrays & Strings',
    description: 'Start with the 17-pattern recognition cheat sheet, then master Sliding Window, Two Pointers, Prefix Sum, and Intervals in Python.',
    tone: 'sage',
    lessons: [
      makeDsaLesson('pydsa-arrays-strings', 'dsa-pattern-sheet', 1, 'DSA Pattern Recognition Cheat Sheet', 'Pattern Cheat Sheet', 'Identify the input, constraint, and signal keyword first—then pick the cleanest pattern before writing code.', {
        sectionLabel: 'Python & DSA · Overview',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'For every problem, first identify the input, what is being asked, the constraints, and repeated keywords. The goal is to recognize the pattern before writing code.',
        ],
        table: {
          headers: ['Pattern', 'Signal / Main Clue'],
          rows: [
            ['Sliding Window', 'Contiguous subarray / substring'],
            ['Two Pointers', 'Sorted data / both ends'],
            ['Fast & Slow Pointers', 'Cycle / middle / repeated state'],
            ['Prefix Sum', 'Range sum / subarray sum'],
            ['Hash Map / Set', 'Fast lookup / frequency'],
            ['Binary Search', 'Sorted or monotonic search space'],
            ['Backtracking', 'All possibilities / choose-undo'],
            ['DFS', 'Deep tree / graph exploration'],
            ['BFS', 'Level order / minimum steps'],
            ['Monotonic Stack', 'Next greater / smaller'],
            ['Heap / Priority Queue', 'Top K / repeated min-max'],
            ['Greedy', 'Local optimum with proof'],
            ['Intervals', 'Ranges / overlaps / meetings'],
            ['Trie', 'Prefixes / dictionary'],
            ['Dynamic Programming', 'Overlapping subproblems / optimization'],
            ['Union Find', 'Connectivity / merging groups'],
            ['Topological Sort', 'Dependencies / prerequisites'],
          ],
        },
        callout: {
          kind: 'note',
          title: 'Short Memory Rule',
          body: 'Use the signal first, then validate with actual constraints. Some problems legitimately fit more than one pattern—choose the one that yields the cleanest solution.',
        },
      }),
      makeDsaLesson('pydsa-arrays-strings', 'dsa-sliding-window', 2, 'Sliding Window', 'Sliding Window', 'Maintain a moving contiguous range with left and right pointers instead of re-scanning subarrays.', {
        sectionLabel: 'Arrays & Strings',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Use this when the problem involves a contiguous subarray or substring and asks for longest / shortest, max / min, or count of valid windows — fixed-size or variable-size ranges.',
        ],
        widget: 'sliding-window',
        checklist: [
          { label: 'Recognition clues', body: 'substring, subarray, contiguous, at most / at least, longest / shortest, replace / remove in a window.' },
          { label: 'Core idea', body: 'Expand the right pointer and shrink the left pointer when the window becomes invalid.' },
          { label: 'Interview tip', body: 'Before coding, say out loud why this pattern fits and what makes brute force too slow.' },
        ],
        code: {
          filename: 'sliding_window.py',
          snippet: `def max_subarray_sum(nums: list[int], k: int) -> int:
    win = sum(nums[:k])
    best = win
    for right in range(k, len(nums)):
        win += nums[right] - nums[right - k]
        best = max(best, win)
    return best`,
          note: 'O(n) time, O(1) extra space—reuses the overlapping middle instead of summing k items repeatedly.',
        },
        practiceLinks: [
          { num: '01', title: '3. Longest Substring Without Repeating Characters', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
          { num: '02', title: '76. Minimum Window Substring', url: 'https://leetcode.com/problems/minimum-window-substring/' },
          { num: '03', title: '209. Minimum Size Subarray Sum', url: 'https://leetcode.com/problems/minimum-size-subarray-sum/' },
          { num: '04', title: '424. Longest Repeating Character Replacement', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/' },
          { num: '05', title: '239. Sliding Window Maximum', url: 'https://leetcode.com/problems/sliding-window-maximum/' },
          { num: '06', title: '438. Find All Anagrams in a String', url: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/' },
          { num: '07', title: '567. Permutation in String', url: 'https://leetcode.com/problems/permutation-in-string/' },
          { num: '08', title: '1004. Max Consecutive Ones III', url: 'https://leetcode.com/problems/max-consecutive-ones-iii/' },
          { num: '09', title: '904. Fruit Into Baskets', url: 'https://leetcode.com/problems/fruit-into-baskets/' },
          { num: '10', title: '1438. Longest Continuous Subarray With Abs Diff ≤ Limit', url: 'https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Wiki — TimeComplexity', url: 'https://wiki.python.org/moin/TimeComplexity' },
        ],
      }),
      makeDsaLesson('pydsa-arrays-strings', 'dsa-two-pointers', 3, 'Two Pointers', 'Two Pointers', 'Move two indices inward or forward to collapse nested O(n²) loops into clean linear scans.', {
        sectionLabel: 'Arrays & Strings',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Use this when two indices can move through the structure to reduce nested loops, especially with sorted data or both ends of an array/string.',
        ],
        widget: 'two-pointers',
        checklist: [
          { label: 'Recognition clues', body: 'sorted array, pair sum, remove duplicates, reverse array, partitioning, palindrome, merge from both ends.' },
          { label: 'Core idea', body: 'Move pointers inward or forward based on the relationship between the current values.' },
          { label: 'Interview tip', body: 'Before coding, say out loud why this pattern fits and what makes brute force too slow.' },
        ],
        practiceLinks: [
          { num: '01', title: '1. Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
          { num: '02', title: '15. 3Sum', url: 'https://leetcode.com/problems/3sum/' },
          { num: '03', title: '26. Remove Duplicates from Sorted Array', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/' },
          { num: '04', title: '27. Remove Element', url: 'https://leetcode.com/problems/remove-element/' },
          { num: '05', title: '125. Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' },
          { num: '06', title: '167. Two Sum II - Input Array Is Sorted', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
          { num: '07', title: '344. Reverse String', url: 'https://leetcode.com/problems/reverse-string/' },
          { num: '08', title: '11. Container With Most Water', url: 'https://leetcode.com/problems/container-with-most-water/' },
          { num: '09', title: '42. Trapping Rain Water', url: 'https://leetcode.com/problems/trapping-rain-water/' },
          { num: '10', title: '283. Move Zeroes', url: 'https://leetcode.com/problems/move-zeroes/' },
        ],
      }),
      makeDsaLesson('pydsa-arrays-strings', 'dsa-prefix-sum', 4, 'Prefix Sum', 'Prefix Sum', 'Precompute cumulative totals once so any subarray sum query runs in O(1).', {
        sectionLabel: 'Arrays & Strings',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Use this when range sums or repeated sum queries are involved.',
        ],
        widget: 'prefix-sum',
        checklist: [
          { label: 'Recognition clues', body: 'range sum, subarray sum, sum of elements between i and j, multiple queries over the same array.' },
          { label: 'Core idea', body: 'Build cumulative information so a range can be answered from two prefix states; combine with a hash map when needed.' },
          { label: 'Interview tip', body: 'Before coding, say out loud why this pattern fits and what makes brute force too slow.' },
        ],
        practiceLinks: [
          { num: '01', title: '303. Range Sum Query - Immutable', url: 'https://leetcode.com/problems/range-sum-query-immutable/' },
          { num: '02', title: '560. Subarray Sum Equals K', url: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
          { num: '03', title: '724. Find Pivot Index', url: 'https://leetcode.com/problems/find-pivot-index/' },
          { num: '04', title: '238. Product of Array Except Self', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
          { num: '05', title: '325. Maximum Size Subarray Sum Equals k', url: 'https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/' },
          { num: '06', title: '525. Contiguous Array', url: 'https://leetcode.com/problems/contiguous-array/' },
          { num: '07', title: '974. Subarray Sums Divisible by K', url: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/' },
          { num: '08', title: '930. Binary Subarrays With Sum', url: 'https://leetcode.com/problems/binary-subarrays-with-sum/' },
          { num: '09', title: '1248. Count Number of Nice Subarrays', url: 'https://leetcode.com/problems/count-number-of-nice-subarrays/' },
          { num: '10', title: '1314. Matrix Block Sum', url: 'https://leetcode.com/problems/matrix-block-sum/' },
        ],
      }),
      makeDsaLesson('pydsa-arrays-strings', 'dsa-intervals', 5, 'Intervals', 'Intervals', 'Sort ranges by start time first, then merge, insert, or count overlaps cleanly.', {
        sectionLabel: 'Arrays & Strings',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Use it when input contains time ranges, meeting slots, or numeric ranges.',
        ],
        diagram: {
          caption: 'Sorting turns chaotic pair comparisons into a single linear boundary check.',
          steps: [
            { id: 's', label: 'Sort by start', sublabel: 'O(n log n)', detail: 'Guarantees overlapping intervals always sit adjacent.', tone: 'stone' },
            { id: 'c', label: 'Compare boundary', sublabel: 'cur.start ≤ prev.end', detail: 'Detects overlap cleanly with one integer comparison.', tone: 'amber' },
            { id: 'm', label: 'Merge or track', sublabel: 'max(end)', detail: 'Extends merged end time or increments room count.', tone: 'sage' },
          ],
        },
        checklist: [
          { label: 'Recognition clues', body: 'meeting times, overlaps, merge ranges, insert interval, remove conflicts.' },
          { label: 'Core idea', body: 'Sort intervals, then reason about overlap using start/end boundaries.' },
        ],
        practiceLinks: [
          { num: '01', title: '56. Merge Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
          { num: '02', title: '57. Insert Interval', url: 'https://leetcode.com/problems/insert-interval/' },
          { num: '03', title: '252. Meeting Rooms', url: 'https://leetcode.com/problems/meeting-rooms/' },
          { num: '04', title: '253. Meeting Rooms II', url: 'https://leetcode.com/problems/meeting-rooms-ii/' },
          { num: '05', title: '986. Interval List Intersections', url: 'https://leetcode.com/problems/interval-list-intersections/' },
          { num: '06', title: '452. Minimum Number of Arrows to Burst Balloons', url: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/' },
          { num: '07', title: '1288. Remove Covered Intervals', url: 'https://leetcode.com/problems/remove-covered-intervals/' },
          { num: '08', title: '732. My Calendar III', url: 'https://leetcode.com/problems/my-calendar-iii/' },
          { num: '09', title: '1229. Meeting Scheduler', url: 'https://leetcode.com/problems/meeting-scheduler/' },
          { num: '10', title: '731. My Calendar II', url: 'https://leetcode.com/problems/my-calendar-ii/' },
        ],
      }),
    ],
  },
  {
    id: 'pydsa-hashing',
    order: 2,
    title: 'Dictionaries, Sets & Hashing',
    shortTitle: 'Hash Maps & Sets',
    description: 'Trade a little memory for O(1) average lookup, frequency counting, deduplication, and grouping.',
    tone: 'sky',
    lessons: [
      makeDsaLesson('pydsa-hashing', 'dsa-hash-map-set', 1, 'Hash Map / Hash Set', 'Hash Map / Set', 'Store seen values or frequency counts in Python dict/set for O(1) average lookup.', {
        sectionLabel: 'Dictionaries & Sets',
        difficulty: 'Beginner',
        readTime: '2 min read',
        leadParagraphs: [
          'Use it when you need fast lookup, counting, grouping, or remembering visited states.',
        ],
        diagram: {
          caption: 'Python dict and set replace inner O(n) scans with constant-time hash table lookups.',
          steps: [
            { id: 'sc', label: 'Scan item x', sublabel: 'one pass', detail: 'Reads each element once from the sequence.', tone: 'stone' },
            { id: 'lu', label: 'Check hash table', sublabel: 'O(1) avg', detail: 'Looks up complement, group key, or seen state instantly.', tone: 'sky' },
            { id: 'st', label: 'Record state', sublabel: 'dict / set', detail: 'Updates frequency count or stores index/group bucket.', tone: 'sage' },
          ],
        },
        checklist: [
          { label: 'Recognition clues', body: 'frequency, count duplicates, seen before, lookup in O(1), pair matching, grouping.' },
          { label: 'Core idea', body: 'Store values or frequencies as you scan so repeated lookups become constant-time on average.' },
        ],
        practiceLinks: [
          { num: '01', title: '1. Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
          { num: '02', title: '49. Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' },
          { num: '03', title: '242. Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' },
          { num: '04', title: '128. Longest Consecutive Sequence', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' },
          { num: '05', title: '347. Top K Frequent Elements', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
          { num: '06', title: '383. Ransom Note', url: 'https://leetcode.com/problems/ransom-note/' },
          { num: '07', title: '217. Contains Duplicate', url: 'https://leetcode.com/problems/contains-duplicate/' },
          { num: '08', title: '36. Valid Sudoku', url: 'https://leetcode.com/problems/valid-sudoku/' },
          { num: '09', title: '454. 4Sum II', url: 'https://leetcode.com/problems/4sum-ii/' },
          { num: '10', title: '380. Insert Delete GetRandom O(1)', url: 'https://leetcode.com/problems/insert-delete-getrandom-o1/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Docs — Dictionaries & Sets', url: 'https://docs.python.org/3/tutorial/datastructures.html#dictionaries' },
        ],
      }),
    ],
  },
  {
    id: 'pydsa-linked-lists',
    order: 3,
    title: 'Linked Lists',
    shortTitle: 'Linked Lists',
    description: 'Detect cycles, find midpoints, and locate repeated states in O(1) space using Fast & Slow Pointers.',
    tone: 'lavender',
    lessons: [
      makeDsaLesson('pydsa-linked-lists', 'dsa-fast-slow', 1, 'Fast and Slow Pointers', 'Fast & Slow Pointers', 'Advance fast two steps and slow one step to spot cycles and find midpoints without extra memory.', {
        sectionLabel: 'Linked Lists',
        difficulty: 'Beginner',
        readTime: '2 min read',
        leadParagraphs: [
          'Use this for detecting cycles, finding middle points, or exploiting repeated states in linked structures and similar sequences.',
        ],
        diagram: {
          caption: 'If a loop exists, fast laps slow inside the cycle; otherwise fast hits None when slow sits at the middle.',
          steps: [
            { id: 'st', label: 'Start at head', sublabel: 'slow=fast=head', detail: 'Both pointers initialize together at node 0.', tone: 'stone' },
            { id: 'mv', label: 'Advance runners', sublabel: 'slow +1 / fast +2', detail: 'Fast closes gap by 1 node every iteration inside any cycle.', tone: 'sky' },
            { id: 'mt', label: 'Meeting check', sublabel: 'slow == fast?', detail: 'Identifies cycle presence or pinpoints midpoint at None.', tone: 'lavender' },
          ],
          loopBack: { fromIndex: 2, toIndex: 1, label: 'until None or meet' },
        },
        checklist: [
          { label: 'Recognition clues', body: 'cycle, loop, middle of linked list, repeated state, circular movement.' },
          { label: 'Core idea', body: 'Fast moves two steps while slow moves one; meeting implies a cycle.' },
        ],
        practiceLinks: [
          { num: '01', title: '141. Linked List Cycle', url: 'https://leetcode.com/problems/linked-list-cycle/' },
          { num: '02', title: '142. Linked List Cycle II', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
          { num: '03', title: '876. Middle of the Linked List', url: 'https://leetcode.com/problems/middle-of-the-linked-list/' },
          { num: '04', title: '287. Find the Duplicate Number', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
          { num: '05', title: '202. Happy Number', url: 'https://leetcode.com/problems/happy-number/' },
          { num: '06', title: '19. Remove Nth Node From End of List', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
          { num: '07', title: '234. Palindrome Linked List', url: 'https://leetcode.com/problems/palindrome-linked-list/' },
          { num: '08', title: '143. Reorder List', url: 'https://leetcode.com/problems/reorder-list/' },
          { num: '09', title: '457. Circular Array Loop', url: 'https://leetcode.com/problems/circular-array-loop/' },
          { num: '10', title: '2487. Remove Nodes From Linked List', url: 'https://leetcode.com/problems/remove-nodes-from-linked-list/' },
        ],
      }),
    ],
  },
  {
    id: 'pydsa-searching',
    order: 4,
    title: 'Searching & Binary Search',
    shortTitle: 'Binary Search',
    description: 'Cut sorted arrays and monotonic answer spaces in half to solve searches in O(log n).',
    tone: 'amber',
    lessons: [
      makeDsaLesson('pydsa-searching', 'dsa-binary-search', 1, 'Binary Search', 'Binary Search', 'Whenever a yes/no condition splits valid vs invalid halves monotonically, discard half every step.', {
        sectionLabel: 'Searching & Sorting',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Use this when the search space is sorted or the answer space is monotonic.',
        ],
        widget: 'binary-search',
        checklist: [
          { label: 'Recognition clues', body: 'sorted array, first / last occurrence, minimum feasible answer, rotated sorted array, monotonic condition.' },
          { label: 'Core idea', body: 'Cut the search space in half whenever the condition tells you which side can be discarded.' },
        ],
        practiceLinks: [
          { num: '01', title: '704. Binary Search', url: 'https://leetcode.com/problems/binary-search/' },
          { num: '02', title: '33. Search in Rotated Sorted Array', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
          { num: '03', title: '34. Find First and Last Position', url: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/' },
          { num: '04', title: '153. Find Minimum in Rotated Sorted Array', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
          { num: '05', title: '875. Koko Eating Bananas', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
          { num: '06', title: '1011. Capacity To Ship Packages Within D Days', url: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/' },
          { num: '07', title: '35. Search Insert Position', url: 'https://leetcode.com/problems/search-insert-position/' },
          { num: '08', title: '74. Search a 2D Matrix', url: 'https://leetcode.com/problems/search-a-2d-matrix/' },
          { num: '09', title: '162. Find Peak Element', url: 'https://leetcode.com/problems/find-peak-element/' },
          { num: '10', title: '981. Time Based Key-Value Store', url: 'https://leetcode.com/problems/time-based-key-value-store/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Docs — bisect (Array Bisection)', url: 'https://docs.python.org/3/library/bisect.html' },
        ],
      }),
    ],
  },
];
