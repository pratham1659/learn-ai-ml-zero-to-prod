import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'collections_demo.py', snippet: '' };
const PY_DOCS = 'https://docs.python.org/3/tutorial/';

function makeColLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'pydsa-python-collections',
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

export const PYTHON_COLLECTIONS_MODULE: Module = {
  id: 'pydsa-python-collections',
  order: 2,
  title: 'Functions, Lambdas & Collections',
  shortTitle: 'Functions & Collections',
  description:
    'Learn how to write reusable functions, solve problems with recursion, transform data cleanly with lambdas, and choose the right Python collection — lists, dictionaries, tuples, or sets — for everyday engineering and interview problems.',
  tone: 'sky',
  lessons: [
    makeColLesson(
      'py-functions-recursion',
      1,
      'Functions, Parameters (*args/**kwargs, / & *) & Recursion',
      'Functions & Recursion',
      'Master Python’s full parameter signature order, mutable default argument trap, call-stack unwinding, tail vs head recursion, Euclidean GCD, and LeetCode 50/231/1137.',
      {
        sectionLabel: 'Functions & Collections',
        notebookPath: '01_PythonTutorial/01_BasicPython/08_Function.ipynb',
        difficulty: 'Beginner–Intermediate',
        readTime: '7 min read',
        leadParagraphs: [
          'Think of a function like a coffee machine: you give it inputs (parameters), it runs a repeatable process without you re-writing the recipe, and it hands back a result with return.',
          'Recursion works like nested Russian dolls — a function solves a smaller copy of itself until it hits a base case, then unwinds back up the call stack.',
        ],
        diagram: {
          caption: 'Required Python parameter order — placing any group out of order raises a SyntaxError.',
          steps: [
            { id: 'po', label: 'pos_only, /', sublabel: 'before /', detail: 'Must be passed by position only, never by keyword.', tone: 'stone' },
            { id: 'nm', label: 'normal', sublabel: 'pos or keyword', detail: 'Standard parameters with optional defaults.', tone: 'sky' },
            { id: 'va', label: '*args', sublabel: 'tuple of extras', detail: 'Collects arbitrary extra positional arguments.', tone: 'amber' },
            { id: 'kw', label: '*, kw_only', sublabel: 'after *', detail: 'Must be passed explicitly by keyword name.', tone: 'lavender' },
            { id: 'dk', label: '**kwargs', sublabel: 'dict of extras', detail: 'Collects arbitrary extra keyword arguments.', tone: 'sage' },
          ],
        },
        callout: {
          kind: 'warning',
          title: 'The Classic Mutable Default Argument Trap',
          body: 'def add_item(x, items=[]): creates that default list ONCE at function definition time, NOT on every call! Calling add_item(1) then add_item(2) returns [1, 2]. Always default to items=None and create items = [] inside the body.',
        },
        table: {
          headers: ['Concept', 'Time / Space', 'Key Note'],
          rows: [
            ['Tail recursion', 'Call is the LAST line', 'Work happens on the way DOWN (Python does not optimize TCO)'],
            ['Head recursion', 'Call is the FIRST line', 'Work happens while unwinding UP the call stack'],
            ['Euclidean GCD', 'O(log min(a, b))', 'gcd(a, b) = gcd(b, a % b); LCM = (a * b) // gcd(a, b)'],
            ['Fast Pow(x, n) LC 50', 'O(log n)', 'Square base & halve exponent — handles negative n via 1/x'],
            ['Naive Fibonacci', 'O(2ⁿ) time', 'Recomputes subtrees; fix with memoization/DP'],
          ],
        },
        codeExamples: [
          {
            filename: 'functions_params_trap.py',
            label: 'Parameter Order & Mutable Trap',
            snippet: `# Required order: pos_only, /, normal, *args, kw_only, **kwargs
def build_request(method, /, path, *tags, timeout=5, **headers):
    return {"method": method, "path": path, "tags": tags, "timeout": timeout, "headers": headers}

# Safe mutable default pattern
def append_log(entry: str, logs: list[str] | None = None) -> list[str]:
    if logs is None:
        logs = []
    logs.append(entry)
    return logs

def min_of_three(a: int, b: int, c: int) -> int:
    best = a
    if b < best: best = b
    if c < best: best = c
    return best

def absolute_value(n: int) -> int:
    return -n if n < 0 else n

if __name__ == "__main__":
    raw_nums = input("Three ints (default 9 3 7): ").strip() or "9 3 7"
    a, b, c = map(int, raw_nums.split())
    print("min_of_three:", min_of_three(a, b, c), "| abs(-12):", absolute_value(-12))

    extra = {"Authorization": "Bearer tok"}
    print(build_request("GET", "/users", "v1", "fast", timeout=10, **extra))
    print("Safe call 1:", append_log("start"))
    print("Safe call 2:", append_log("next"))  # fresh list every time!`,
          },
          {
            filename: 'recursion_and_leetcode.py',
            label: 'Recursion, GCD & LC 50 / 231 / 1137',
            snippet: `def gcd(a: int, b: int) -> int:
    return a if b == 0 else gcd(b, a % b)

def lcm(a: int, b: int) -> int:
    return abs(a * b) // gcd(a, b) if a and b else 0

def my_pow(x: float, n: int) -> float:
    if n < 0:
        return 1.0 / my_pow(x, -n)
    if n == 0:
        return 1.0
    half = my_pow(x, n // 2)
    return half * half if n % 2 == 0 else half * half * x

def is_power_of_two(n: int) -> bool:
    return n > 0 and (n == 1 or (n % 2 == 0 and is_power_of_two(n // 2)))

def tribonacci(n: int) -> int:
    if n == 0: return 0
    if n <= 2: return 1
    a, b, c = 0, 1, 1
    for _ in range(3, n + 1):
        a, b, c = b, c, a + b + c
    return c

def reverse_range(arr: list[int], left: int, right: int) -> None:
    if left >= right:
        return
    arr[left], arr[right] = arr[right], arr[left]
    reverse_range(arr, left + 1, right - 1)

def is_pal_rec(s: str, l: int, r: int) -> bool:
    if l >= r:
        return True
    return s[l] == s[r] and is_pal_rec(s, l + 1, r - 1)

def print_head_vs_tail(n: int) -> None:
    # Head recursion: prints 1..n during unwind
    def head(k: int) -> None:
        if k == 0: return
        head(k - 1)
        print(k, end=" ")
    print("Head (1..n):", end=" ")
    head(n)
    print()

if __name__ == "__main__":
    a, b = map(int, (input("Pair for GCD/LCM (default 48 18): ").strip() or "48 18").split())
    print(f"GCD={gcd(a, b)}, LCM={lcm(a, b)}")
    print("Pow(2, -3):", my_pow(2.0, -3))
    print("Power of 2 (16):", is_power_of_two(16), "| (18):", is_power_of_two(18))
    print("Tribonacci(10):", tribonacci(10))
    arr = [1, 2, 3, 4, 5, 6, 7]
    reverse_range(arr, 2, 5)
    print("Reversed [2..5]:", arr)
    print("Palindrome 'radar':", is_pal_rec("radar", 0, 4))
    print_head_vs_tail(5)`,
            note: 'Covers tail vs head recursion, Euclidean GCD/LCM, reversing subarrays recursively, LC 50, LC 231, and LC 1137.',
          },
        ],
        practiceLinks: [
          { num: '01', title: '1137. N-th Tribonacci Number', url: 'https://leetcode.com/problems/n-th-tribonacci-number/' },
          { num: '02', title: '231. Power of Two', url: 'https://leetcode.com/problems/power-of-two/' },
          { num: '03', title: '50. Pow(x, n)', url: 'https://leetcode.com/problems/powx-n/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Defining Functions', url: `${PY_DOCS}controlflow.html#defining-functions` },
        ],
      }
    ),

    makeColLesson(
      'py-lambda-functional',
      2,
      'Lambda Functions, map(), filter(), sorted() & reduce()',
      'Lambda, map & filter',
      'Write concise one-expression anonymous functions for sort keys, data transformations, filtering, and reduction.',
      {
        sectionLabel: 'Functions & Collections',
        notebookPath: '01_PythonTutorial/01_BasicPython/09_Lambda.ipynb',
        difficulty: 'Beginner–Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'A lambda is a small, unnamed single-expression function — handy as a disposable adapter passed straight into sorted(key=...), map(), filter(), or functools.reduce().',
          'Rule of thumb: if your logic needs multiple lines, loops, or a docstring, use a named def function instead so stack traces and code reviews stay readable.',
        ],
        table: {
          headers: ['Tool', 'Purpose', 'Return Type'],
          rows: [
            ['lambda x: x * 2', 'Inline single-expression function', 'function object'],
            ['map(fn, iterable)', 'Transform every item', 'lazy iterator (wrap in list())'],
            ['filter(pred, iterable)', 'Keep items where pred(x) is True', 'lazy iterator (wrap in list())'],
            ['sorted(seq, key=fn)', 'Order complex tuples/dicts cleanly', 'new sorted list'],
            ['reduce(fn, seq)', 'Fold all items into one value', 'single accumulated value'],
          ],
        },
        codeExamples: [
          {
            filename: 'lambda_pipeline.py',
            label: 'Full map / filter / sorted / reduce',
            snippet: `from functools import reduce

if __name__ == "__main__":
    raw = input("Enter comma-separated ints (default 1,2,3,4,5,6): ").strip() or "1,2,3,4,5,6"
    nums = [int(x.strip()) for x in raw.split(",")]

    # Inline conditional lambda
    parity = lambda n: "even" if n % 2 == 0 else "odd"
    print("Parity of first:", nums[0], "->", parity(nums[0]))

    # map() + filter() + reduce()
    squared = list(map(lambda x: x * x, nums))
    evens = list(filter(lambda x: x % 2 == 0, nums))
    product = reduce(lambda acc, x: acc * x, nums, 1)
    print("Squared:", squared)
    print("Evens:  ", evens)
    print("Product:", product)

    # sorted() with custom key
    scores = [("alex", 88), ("sam", 96), ("maya", 91)]
    by_score_desc = sorted(scores, key=lambda pair: pair[1], reverse=True)
    print("Leaderboard:", by_score_desc)

# Sample Output (default input):
# Squared: [1, 4, 9, 16, 25, 36]
# Evens:   [2, 4, 6]
# Product: 720
# Leaderboard: [('sam', 96), ('maya', 91), ('alex', 88)]`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Lambda Expressions', url: `${PY_DOCS}controlflow.html#lambda-expressions` },
        ],
      }
    ),

    makeColLesson(
      'py-lists-kadane-matrices',
      3,
      'Lists, Copies, Comprehensions, Kadane’s Algorithm & Matrices',
      'Lists, Kadane & Matrices',
      'Dynamic ordered arrays, list operation Big-O, shallow vs deep copies, comprehensions, Kadane’s algorithm, and 8 full LeetCode array/matrix programs.',
      {
        sectionLabel: 'Functions & Collections',
        notebookPath: '01_PythonTutorial/01_BasicPython/10_List.ipynb',
        difficulty: 'Intermediate',
        readTime: '7 min read',
        leadParagraphs: [
          'A Python list is a dynamic, ordered, mutable array of object references. Appending at the tail is amortized O(1), while inserting or popping at index 0 shifts every element right/left — O(n)!',
          'Use the Memory & Copy Lab below to inspect aliasing vs shallow vs deep copies before diving into Kadane’s Algorithm and Spiral Matrix.',
        ],
        widget: 'memory-refs',
        table: {
          headers: ['Operation', 'Time Complexity', 'Note'],
          rows: [
            ['arr[i] / len(arr)', 'O(1)', 'Direct index lookup or cached length'],
            ['append(x) / pop()', 'O(1) amortized', 'Fast tail stack operations'],
            ['insert(0, x) / pop(0)', 'O(n)', 'Shifts all remaining elements'],
            ['x in arr / remove(x)', 'O(n)', 'Linear scan — use set for O(1) lookup'],
            ['arr.sort()', 'O(n log n) Timsort', 'Sorts in place, returns None!'],
            ['arr.extend(other)', 'O(k)', 'Unpacks items vs append(other) nesting'],
          ],
        },
        callout: {
          kind: 'worked',
          title: 'Kadane’s Algorithm Intuition (Maximum Subarray, LC 53)',
          body: 'At each element x, ask one question: is it better to extend the previous running subarray (cur + x), or restart fresh at x? Track best = max(best, cur). One linear O(n) pass, O(1) space!',
        },
        codeExamples: [
          {
            filename: 'list_ops_and_copy.py',
            label: 'Operations, Copies & Comprehensions',
            snippet: `import copy

if __name__ == "__main__":
    nums = [10, 20, 30]
    nums.append(40)
    nums.extend([50, 60])
    nums.insert(1, 15)
    popped = nums.pop()
    print("List:", nums, "| Popped:", popped)
    print("Slice every 2nd:", nums[::2], "| Reversed:", nums[::-1])

    # Alias vs Shallow vs Deep copy
    nested = [[1, 2], [3, 4]]
    alias = nested
    shallow = nested.copy()
    deep = copy.deepcopy(nested)
    nested[0].append(99)
    print("Alias:  ", alias)   # sees 99
    print("Shallow:", shallow) # ALSO sees 99!
    print("Deep:   ", deep)    # untouched [[1, 2], [3, 4]]

    # List comprehension with filter
    limit = int(input("Squares up to N (default 6): ") or "6")
    even_squares = [x * x for x in range(1, limit + 1) if x % 2 == 0]
    print("Even squares:", even_squares)`,
          },
          {
            filename: 'kadane_and_arrays_lc.py',
            label: 'Kadane & Array LeetCode (6)',
            snippet: `def running_sum(nums: list[int]) -> list[int]:
    # LC 1480
    out, total = [], 0
    for x in nums:
        total += x
        out.append(total)
    return out

def remove_duplicates_ii(nums: list[int]) -> int:
    # LC 80: allow at most 2 copies in-place
    k = 0
    for x in nums:
        if k < 2 or x != nums[k - 2]:
            nums[k] = x
            k += 1
    return k

def sort_by_parity(nums: list[int]) -> list[int]:
    # LC 905
    return [x for x in nums if x % 2 == 0] + [x for x in nums if x % 2 == 1]

def max_subarray_kadane(nums: list[int]) -> int:
    # LC 53: O(n) time, O(1) space
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best

def max_profit_one_tx(prices: list[int]) -> int:
    # LC 121
    min_price, best = prices[0], 0
    for p in prices[1:]:
        min_price = min(min_price, p)
        best = max(best, p - min_price)
    return best

def max_profit_multi_tx(prices: list[int]) -> int:
    # LC 122: greedy collect every upward step
    return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, len(prices)))

if __name__ == "__main__":
    raw = input("Array ints (default -2,1,-3,4,-1,2,1,-5,4): ").strip() or "-2,1,-3,4,-1,2,1,-5,4"
    arr = [int(x) for x in raw.split(",")]
    print("LC 1480 Running Sum:", running_sum(arr))
    print("LC 53 Kadane Max Sum:", max_subarray_kadane(arr))
    print("LC 905 By Parity:", sort_by_parity(arr))
    dup = [1, 1, 1, 2, 2, 3]
    k = remove_duplicates_ii(dup)
    print("LC 80 Keep <=2:", dup[:k])
    prices = [7, 1, 5, 3, 6, 4]
    print("LC 121 1-tx profit:", max_profit_one_tx(prices), "| LC 122 multi-tx:", max_profit_multi_tx(prices))`,
          },
          {
            filename: 'matrices_spiral.py',
            label: 'Matrices: Wealth & Spiral (LC 1672, 54)',
            snippet: `def richest_customer_wealth(accounts: list[list[int]]) -> int:
    return max(sum(row) for row in accounts)

def spiral_order(matrix: list[list[int]]) -> list[int]:
    if not matrix:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    res = []
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            res.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            res.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                res.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                res.append(matrix[r][left])
            left += 1
    return res

if __name__ == "__main__":
    mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
    print("LC 1672 Richest row sum:", richest_customer_wealth(mat))
    print("LC 54 Spiral order:", spiral_order(mat))  # [1, 2, 3, 6, 9, 8, 7, 4, 5]`,
          },
        ],
        practiceLinks: [
          { num: '01', title: '1480. Running Sum of 1d Array', url: 'https://leetcode.com/problems/running-sum-of-1d-array/' },
          { num: '02', title: '80. Remove Duplicates from Sorted Array II', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/' },
          { num: '03', title: '905. Sort Array By Parity', url: 'https://leetcode.com/problems/sort-array-by-parity/' },
          { num: '04', title: '53. Maximum Subarray', url: 'https://leetcode.com/problems/maximum-subarray/' },
          { num: '05', title: '121. Best Time to Buy and Sell Stock', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
          { num: '06', title: '122. Best Time to Buy and Sell Stock II', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/' },
          { num: '07', title: '1672. Richest Customer Wealth', url: 'https://leetcode.com/problems/richest-customer-wealth/' },
          { num: '08', title: '54. Spiral Matrix', url: 'https://leetcode.com/problems/spiral-matrix/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Data Structures — Lists', url: `${PY_DOCS}datastructures.html` },
        ],
      }
    ),

    makeColLesson(
      'py-dicts-hashing',
      4,
      'Dictionaries, Views, Hashing & 8 LeetCode Hashmap Problems',
      'Dictionaries & Hashing',
      'O(1) average key-value lookups, .get() vs [], setdefault, view objects, character hashing traps, and 8 full LeetCode solutions.',
      {
        sectionLabel: 'Functions & Collections',
        notebookPath: '01_PythonTutorial/01_BasicPython/11_Dictionary.ipynb',
        difficulty: 'Intermediate',
        readTime: '7 min read',
        leadParagraphs: [
          'Think of a dictionary like a super-fast hash index: feed a hashable key (str, int, tuple), jump directly to its bucket in O(1) average time, and retrieve its value without scanning the whole dataset.',
          'Dictionaries preserve insertion order (Python 3.7+) and expose live view objects via .keys(), .values(), and .items() that reflect edits automatically.',
        ],
        table: {
          headers: ['Approach', 'Handles Uppercase/Unicode?', 'Time / Space'],
          rows: [
            ['Array [0]*26 (ord(ch)-97)', 'NO — crashes/wraps on "A" or "!"', 'O(n+m) time, O(1) fixed space'],
            ['dict with .get(k, 0)', 'YES — any hashable key works', 'O(n+m) time, O(k) unique keys'],
            ['d[missing] vs d.get(missing)', '—', '[] raises KeyError; .get() returns None/default'],
          ],
        },
        callout: {
          kind: 'note',
          title: 'Figure Note: Frequency Array Trap',
          body: 'Using ord("A") - 97 produces -32 (negative index wraparound!). For arbitrary text, uppercase, or Unicode, ALWAYS prefer a dict keyed directly by the character with freq.get(ch, 0) + 1.',
        },
        codeExamples: [
          {
            filename: 'dict_methods_hashing.py',
            label: 'Methods, Views & Frequency Hashing',
            snippet: `if __name__ == "__main__":
    # Safe access, setdefault, fromkeys & live view objects
    user = {"name": "Alex", "role": "engineer"}
    print("get missing:", user.get("team", "platform"))
    user.setdefault("level", "L4")
    keys_view = user.keys()
    user["region"] = "us-east"
    print("Live keys view updated:", list(keys_view))

    # Dict comprehension + fromkeys
    defaults = dict.fromkeys(["read", "write", "admin"], False)
    squares = {x: x * x for x in range(1, 5)}
    print("Defaults:", defaults, "| Squares:", squares)

    # Mixed-case & symbol character hashing (safe dict vs brittle 26-array)
    text = input("Enter text to count chars (default 'Hello! Hi'): ").strip() or "Hello! Hi"
    freq: dict[str, int] = {}
    for ch in text:
        freq[ch] = freq.get(ch, 0) + 1
    print("Character counts:", freq)

    # Nested dict lookup
    services = {"auth": {"port": 8001, "healthy": True}, "rag": {"port": 8002, "healthy": True}}
    print("RAG port:", services["rag"]["port"])`,
          },
          {
            filename: 'leetcode_hashmaps.py',
            label: '8 Full LeetCode Hashmap Solutions',
            snippet: `from collections import defaultdict

def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []

def first_uniq_char(s: str) -> int:
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if freq[ch] == 1:
            return i
    return -1

def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    cnt = {}
    for ch in s: cnt[ch] = cnt.get(ch, 0) + 1
    for ch in t:
        cnt[ch] = cnt.get(ch, 0) - 1
        if cnt[ch] < 0: return False
    return True

def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for word in strs:
        groups[tuple(sorted(word))].append(word)
    return list(groups.values())

def count_good_substrings(s: str) -> int:
    # LC 1876: size-3 distinct window
    return sum(1 for i in range(len(s) - 2) if len(set(s[i:i+3])) == 3)

def length_of_longest_substring(s: str) -> int:
    # LC 3: sliding window + hashmap
    last, left, best = {}, 0, 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best

if __name__ == "__main__":
    print("LC 1 two_sum:", two_sum([2, 7, 11, 15], 9))
    print("LC 349 intersection:", list(set([1, 2, 2, 1]) & set([2, 2])))
    print("LC 387 first_uniq('leetcode'):", first_uniq_char("leetcode"))
    print("LC 242 is_anagram:", is_anagram("anagram", "nagaram"))
    print("LC 49 group_anagrams:", group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
    print("LC 1876 good substrings('xyzzaz'):", count_good_substrings("xyzzaz"))
    s = input("Longest unique substring input (default 'abcabcbb'): ").strip() or "abcabcbb"
    print("LC 3 length:", length_of_longest_substring(s))`,
          },
        ],
        practiceLinks: [
          { num: '01', title: '1. Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
          { num: '02', title: '167. Two Sum II - Sorted', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
          { num: '03', title: '349. Intersection of Two Arrays', url: 'https://leetcode.com/problems/intersection-of-two-arrays/' },
          { num: '04', title: '387. First Unique Character', url: 'https://leetcode.com/problems/first-unique-character-in-a-string/' },
          { num: '05', title: '242. Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' },
          { num: '06', title: '49. Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' },
          { num: '07', title: '1876. Substrings of Size Three with Distinct Characters', url: 'https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/' },
          { num: '08', title: '3. Longest Substring Without Repeating Characters', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Dictionaries', url: `${PY_DOCS}datastructures.html#dictionaries` },
        ],
      }
    ),

    makeColLesson(
      'py-tuples-unpacking',
      5,
      'Tuples, Single-Element Gotcha, Unpacking & Hashability',
      'Tuples & Unpacking',
      'Immutable ordered records: why (5,) needs a comma, swapping without temp variables, sorted() vs .sort(), and why tuples work as dict keys while lists cannot.',
      {
        sectionLabel: 'Functions & Collections',
        notebookPath: '01_PythonTutorial/01_BasicPython/12_Tupple.ipynb',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'A tuple is a read-only, ordered sequence — ideal for fixed records like (lat, lon) coordinates, RGB colors, or returning multiple values from a function.',
          'Because tuples containing only immutable elements are hashable, Python lets you use them directly as dictionary keys and set members — whereas lists raise TypeError: unhashable type: "list".',
        ],
        table: {
          headers: ['Feature', 'Tuple (1, 2)', 'List [1, 2]'],
          rows: [
            ['Mutable?', 'No (cannot assign t[0] = 9)', 'Yes'],
            ['Dict key / Set item?', 'Yes (if contents hashable)', 'No (unhashable)'],
            ['Methods', 'Only count(), index()', 'append, extend, pop, sort, ...'],
            ['Sorting', 'sorted(t) -> returns new list', 'lst.sort() in place'],
          ],
        },
        callout: {
          kind: 'warning',
          title: 'Single-Element Tuple Gotcha',
          body: '(5) is just the integer 5 in parentheses! Always include the trailing comma: single = (5,) -> type(single) is tuple.',
        },
        codeExamples: [
          {
            filename: 'tuples_full_demo.py',
            label: 'Unpacking, Gotcha & Dict Keys',
            snippet: `if __name__ == "__main__":
    # Single-element gotcha
    not_a_tuple = (5)
    real_tuple = (5,)
    print(type(not_a_tuple).__name__, "|", type(real_tuple).__name__)

    # Packing, unpacking & swap without temp variable
    user_input = input("Enter host and port (default localhost 8080): ").strip() or "localhost 8080"
    host, port_str = user_input.split()
    endpoint = (host, int(port_str))
    h, p = endpoint
    a, b = 10, 20
    a, b = b, a
    print(f"Endpoint unpacked: {h}:{p} | Swapped: {a}, {b}")

    # Operations: count, index, min/max/sum, sorted()
    nums = (4, 1, 7, 1, 9, 2)
    print("count(1):", nums.count(1), "index(7):", nums.index(7), "sorted:", sorted(nums))

    # Tuple as dictionary key (lists would raise TypeError!)
    grid_labels = {(0, 0): "origin", (1, 2): "sensor-A"}
    print("Grid lookup:", grid_labels[(1, 2)])`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Tuples & Sequences', url: `${PY_DOCS}datastructures.html#tuples-and-sequences` },
        ],
      }
    ),

    makeColLesson(
      'py-sets-algebra',
      6,
      'Sets, Set Algebra & remove() vs discard()',
      'Sets & Set Algebra',
      'Unordered collections of unique hashable items with O(1) membership, union/intersection/difference/symmetric difference, and safe deletion.',
      {
        sectionLabel: 'Functions & Collections',
        notebookPath: '01_PythonTutorial/01_BasicPython/13_Set.ipynb',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Think of a set like a guest badge list at a conference door: duplicates are ignored automatically, order doesn’t matter (no indexing s[0]!), and checking whether a badge is inside takes O(1) average time.',
        ],
        table: {
          headers: ['Operation', 'Operator', 'Method', 'Meaning'],
          rows: [
            ['Union', 'A | B', 'A.union(B)', 'In A, B, or both'],
            ['Intersection', 'A & B', 'A.intersection(B)', 'In both A and B'],
            ['Difference', 'A - B', 'A.difference(B)', 'In A but NOT in B'],
            ['Symmetric diff', 'A ^ B', 'A.symmetric_difference(B)', 'In exactly one set'],
            ['Delete safe', '—', 'A.discard(x)', 'Silent no-op if x is missing'],
            ['Delete strict', '—', 'A.remove(x)', 'Raises KeyError if x is missing'],
          ],
        },
        codeExamples: [
          {
            filename: 'sets_algebra_demo.py',
            label: 'Unique Count, Algebra & Safe Delete',
            snippet: `if __name__ == "__main__":
    # Count unique items from input
    raw = input("Enter tags with duplicates (default py,ai,py,dsa,ai): ").strip() or "py,ai,py,dsa,ai"
    tags = [t.strip() for t in raw.split(",")]
    unique_tags = set(tags)
    print(f"Total={len(tags)}, Unique={len(unique_tags)} -> {unique_tags}")

    # Set algebra
    backend = {"python", "sql", "docker"}
    ml = {"python", "pytorch", "numpy"}
    print("Union:       ", backend | ml)
    print("Intersection:", backend & ml)
    print("Only backend:", backend - ml)
    print("Sym diff:    ", backend ^ ml)

    # discard() vs remove()
    backend.discard("rust")  # safe, no error
    print("After safe discard:", backend)
    # backend.remove("rust") -> would raise KeyError!

    # Empty set MUST use set(), NOT {} (which creates a dict!)
    empty = set()
    print("type(set()):", type(empty).__name__, "| type({}):", type({}).__name__)`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Sets Documentation', url: `${PY_DOCS}datastructures.html#sets` },
        ],
      }
    ),
  ],
};
