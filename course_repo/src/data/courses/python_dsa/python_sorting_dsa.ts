import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'sorting_dsa.py', snippet: '' };

function makeSortDsaLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'pydsa-sorting-worked',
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

export const PYTHON_SORTING_DSA_MODULE: Module = {
  id: 'pydsa-sorting-worked',
  order: 4,
  title: 'Sorting Algorithms & Worked Array Patterns',
  shortTitle: 'Sorting & Worked DSA',
  description:
    'Understand how classic sorting algorithms work visually step-by-step and practice essential array and two-pointer problem-solving patterns through complete runnable Python programs.',
  tone: 'amber',
  lessons: [
    makeSortDsaLesson(
      'dsa-sorting-algorithms',
      1,
      'Sorting Algorithms: Selection, Bubble, Insertion, Merge & Quick',
      'Sorting Algorithms',
      'Compare O(n²) vs O(n log n) sorting algorithms interactively with best/average/worst cases, stability, and full runnable Python implementations.',
      {
        sectionLabel: 'Sorting & Worked DSA',
        notebookPath: '01_PythonTutorial/02_DsaPython/16_SortingAlgos.ipynb',
        difficulty: 'Beginner–Intermediate',
        readTime: '6 min read',
        leadParagraphs: [
          'Think of organizing a hand of playing cards: Insertion Sort slides each new card into place, Selection Sort scans the remaining cards for the smallest, Bubble Sort swaps neighbors repeatedly, and Merge/Quick Sort split the deck recursively to beat O(n²).',
          'Step through all five algorithms interactively below — watch comparisons vs writes drop dramatically as you move from O(n²) to O(n log n).',
        ],
        widget: 'sorting-visualizer',
        table: {
          headers: ['Algorithm', 'Best', 'Average', 'Worst', 'Space', 'Stable?'],
          rows: [
            ['Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'No'],
            ['Bubble Sort (is_swap flag)', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
            ['Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
            ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes'],
            ['Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)', 'No'],
            ['Python Timsort (.sort())', 'O(n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes'],
          ],
        },
        callout: {
          kind: 'note',
          title: 'Key Difference Among O(n²) Sorts',
          body: 'Selection Sort stays O(n²) even on an already-sorted array because it has no early exit. Bubble Sort hits O(n) best case ONLY with the `is_swap` flag. Insertion Sort achieves O(n) naturally with zero extra flags!',
        },
        codeExamples: [
          {
            filename: 'sorting_on2.py',
            label: 'Selection, Bubble & Insertion',
            snippet: `def selection_sort(nums: list[int]) -> list[int]:
    a = nums.copy()
    n = len(a)
    for i in range(n):
        min_idx = i
        for j in range(i + 1, n):
            if a[j] < a[min_idx]:
                min_idx = j
        a[i], a[min_idx] = a[min_idx], a[i]
    return a

def bubble_sort(nums: list[int]) -> list[int]:
    a = nums.copy()
    n = len(a)
    for i in range(n - 2, -1, -1):
        is_swap = False
        for j in range(0, i + 1):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                is_swap = True
        if not is_swap:
            return a  # early exit -> O(n) best case!
    return a

def insertion_sort(nums: list[int]) -> list[int]:
    a = nums.copy()
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a

if __name__ == "__main__":
    raw = input("Enter ints (default 5,7,8,4,1,6,9,2): ").strip() or "5,7,8,4,1,6,9,2"
    nums = [int(x) for x in raw.split(",")]
    print("Selection:", selection_sort(nums))
    print("Bubble:   ", bubble_sort(nums))
    print("Insertion:", insertion_sort(nums))`,
          },
          {
            filename: 'sorting_nlogn.py',
            label: 'Merge Sort & Quick Sort',
            snippet: `def merge_sort(nums: list[int]) -> list[int]:
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged

def quick_sort(nums: list[int]) -> list[int]:
    a = nums.copy()
    def partition(l: int, r: int) -> int:
        pivot, i = a[r], l
        for j in range(l, r):
            if a[j] <= pivot:
                a[i], a[j] = a[j], a[i]
                i += 1
        a[i], a[r] = a[r], a[i]
        return i
    def qs(l: int, r: int) -> None:
        if l < r:
            p = partition(l, r)
            qs(l, p - 1)
            qs(p + 1, r)
    qs(0, len(a) - 1)
    return a

if __name__ == "__main__":
    raw = input("Enter ints (default 5,7,8,4,1,6,9,2): ").strip() or "5,7,8,4,1,6,9,2"
    nums = [int(x) for x in raw.split(",")]
    print("Merge Sort:", merge_sort(nums))
    print("Quick Sort:", quick_sort(nums))`,
            note: 'Includes complete runnable Merge Sort and in-place Lomuto Quick Sort implementations.',
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Sorting HOW TO (Timsort)', url: 'https://docs.python.org/3/howto/sorting.html' },
        ],
      }
    ),

    makeSortDsaLesson(
      'dsa-worked-arrays-pointers',
      2,
      'Worked Array Fundamentals & Two-Pointer Full Programs',
      'Worked Array & Pointers',
      'Full runnable Python programs covering min/max/2nd-largest, sorted checks, in-place deduplication, 3Sum, merging sorted arrays, sorted squares, and linked-list cycle detection.',
      {
        sectionLabel: 'Sorting & Worked DSA',
        notebookPaths: [{ label: 'Two Pointers', path: '01_PythonTutorial/02_DsaPython/14_DsaPattern_part01.ipynb' }, { label: 'Array Patterns', path: '01_PythonTutorial/02_DsaPython/18_DsaPattern_part02.ipynb' }],
        difficulty: 'Beginner–Intermediate',
        readTime: '6 min read',
        leadParagraphs: [
          'Two pointers collapse O(n²) nested loops into coordinated O(n) single passes — usually O(1) space. Match the pointer shape to the problem: converging (opposite ends), same-direction (slow/fast dedup), one-per-array (merge), or fast/slow (linked-list cycle).',
        ],
        diagram: {
          caption: 'Pick the right Two-Pointer variant from the input shape.',
          steps: [
            { id: 'conv', label: 'Converging', sublabel: 'left=0, right=n-1', detail: 'Sorted pair sum (LC 167), 3Sum (LC 15), reverse string (LC 344).', tone: 'sage' },
            { id: 'same', label: 'Same-Direction', sublabel: 'slow / fast', detail: 'In-place deduplication (LC 26) & partitioning.', tone: 'sky' },
            { id: 'two', label: 'One-Per-Array', sublabel: 'i on A, j on B', detail: 'Merge two sorted arrays (LC 88) and squares merge (LC 977).', tone: 'amber' },
            { id: 'floyd', label: 'Fast / Slow (2×)', sublabel: 'Floyd cycle', detail: 'Detect linked list cycle (LC 141) in O(1) memory.', tone: 'coral' },
          ],
        },
        codeExamples: [
          {
            filename: 'array_fundamentals.py',
            label: 'Largest, 2nd Largest, Sorted & LC 26',
            snippet: `def largest_and_smallest(nums: list[int]) -> tuple[int, int]:
    hi, lo = float("-inf"), float("+inf")
    for x in nums:
        if x > hi: hi = x
        if x < lo: lo = x
    return int(hi), int(lo)

def second_largest(nums: list[int]) -> int | float:
    large = s_large = float("-inf")
    for x in nums:
        if x > large:
            s_large, large = large, x
        elif x > s_large and x != large:
            s_large = x
    return s_large

def is_sorted(nums: list[int]) -> bool:
    return all(nums[i] <= nums[i + 1] for i in range(len(nums) - 1))

def remove_duplicates_optimal(nums: list[int]) -> int:
    if not nums: return 0
    slow = 0
    for fast in range(1, len(nums)):
        if nums[fast] != nums[slow]:
            slow += 1
            nums[slow] = nums[fast]
    return slow + 1

if __name__ == "__main__":
    raw = input("Enter ints (default 55,32,-97,99,3,67): ").strip() or "55,32,-97,99,3,67"
    nums = [int(x) for x in raw.split(",")]
    hi, lo = largest_and_smallest(nums)
    print(f"Max={hi}, Min={lo}, 2nd Largest={second_largest(nums)}, Sorted={is_sorted(nums)}")
    print("Works on all-negatives too:", largest_and_smallest([-55, -32, -97, -3]))
    dup = [1, 1, 1, 2, 3, 4, 4, 7, 9, 9, 10]
    k = remove_duplicates_optimal(dup)
    print(f"LC 26 optimal -> k={k}, unique={dup[:k]}")`,
          },
          {
            filename: 'two_pointer_full_suite.py',
            label: 'LC 167, 15, 344, 88, 977 & 141',
            snippet: `class ListNode:
    def __init__(self, val: int = 0, next=None):
        self.val = val
        self.next = next

def pair_sum_sorted(nums: list[int], target: int) -> list[int]:
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target: return [l, r]
        if s < target: l += 1
        else: r -= 1
    return []

def three_sum(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    res = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]: continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            tot = nums[i] + nums[l] + nums[r]
            if tot == 0:
                res.append([nums[i], nums[l], nums[r]])
                l += 1; r -= 1
                while l < r and nums[l] == nums[l - 1]: l += 1
            elif tot < 0: l += 1
            else: r -= 1
    return res

def merge_sorted(a: list[int], b: list[int]) -> list[int]:
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]: out.append(a[i]); i += 1
        else: out.append(b[j]); j += 1
    out.extend(a[i:]); out.extend(b[j:])
    return out

def sorted_squares(nums: list[int]) -> list[int]:
    n = len(nums)
    res, l, r, p = [0] * n, 0, n - 1, n - 1
    while l <= r:
        if abs(nums[l]) > abs(nums[r]):
            res[p] = nums[l] ** 2; l += 1
        else:
            res[p] = nums[r] ** 2; r -= 1
        p -= 1
    return res

def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast: return True
    return False

if __name__ == "__main__":
    print("LC 167 pair_sum:", pair_sum_sorted([2, 7, 11, 15], 9))
    print("LC 15 three_sum:", three_sum([-1, 0, 1, 2, -1, -4]))
    print("LC 88 merge:", merge_sorted([1, 3, 5, 7], [2, 4, 6, 8, 10]))
    print("LC 977 squares:", sorted_squares([-10, -4, -1, 0, 3, 9]))
    n3 = ListNode(3); n2 = ListNode(2, n3); n1 = ListNode(1, n2)
    print("LC 141 no cycle:", has_cycle(n1))
    n3.next = n2
    print("LC 141 with cycle:", has_cycle(n1))`,
          },
        ],
        practiceLinks: [
          { num: '01', title: '167. Two Sum II - Input Array Is Sorted', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
          { num: '02', title: '15. 3Sum', url: 'https://leetcode.com/problems/3sum/' },
          { num: '03', title: '26. Remove Duplicates from Sorted Array', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/' },
          { num: '04', title: '88. Merge Sorted Array', url: 'https://leetcode.com/problems/merge-sorted-array/' },
          { num: '05', title: '977. Squares of a Sorted Array', url: 'https://leetcode.com/problems/squares-of-a-sorted-array/' },
          { num: '06', title: '141. Linked List Cycle', url: 'https://leetcode.com/problems/linked-list-cycle/' },
        ],
      }
    ),
  ],
};
