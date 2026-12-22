import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'main.py', snippet: '' };
const PY_DOCS = 'https://docs.python.org/3/tutorial/';

function makePyCoreLesson(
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

export const PYTHON_CORE_MODULES: Module[] = [
  {
    id: 'pydsa-python-core',
    order: 1,
    title: 'Python Core & Control Flow',
    shortTitle: 'Python Core',
    description:
      'Build a strong Python foundation from scratch — covering how scripts run, variables and data types, operators, decision making, strings, loops, and hands-on practice programs with real inputs.',
    tone: 'sage',
    lessons: [
      makePyCoreLesson(
        'pydsa-python-core',
        'py-intro-basics',
        1,
        'Python Setup, I/O, Typecasting, Modules & __main__',
        'Intro, I/O & __main__',
        'How Python runs scripts, handles print()/input(), typecasting, indentation, docstrings, built-in math/random modules, and the __name__ == "__main__" guard.',
        {
          sectionLabel: 'Python Core',
          notebookPath: '01_PythonTutorial/01_BasicPython/01_IntroPython.ipynb',
          difficulty: 'Beginner',
          readTime: '5 min read',
          leadParagraphs: [
            'Think of a Python script like a recipe card on a kitchen counter: Python executes it top-to-bottom, relies on indentation (whitespace) instead of curly braces to group blocks, and treats every line typed into input() as raw text until you explicitly cast it.',
            'This lesson walks through installing packages, printing and reading input, type conversion, escape characters, comments vs docstrings, built-in math and random helpers, the __name__ == "__main__" entry guard, and a quick preview of classes.',
          ],
          diagram: {
            caption: 'How Python executes a file directly vs importing it as a reusable module.',
            steps: [
              { id: 'load', label: 'Load File', sublabel: 'parse & indent check', detail: 'Bad spacing raises IndentationError before a single line executes.', tone: 'stone' },
              { id: 'name', label: 'Set __name__', sublabel: '"__main__" or module', detail: 'Direct run sets __name__ = "__main__"; import sets it to the filename.', tone: 'sky' },
              { id: 'guard', label: 'if __name__ == "__main__"', sublabel: 'entry guard', detail: 'Runs CLI demo/tests only when launched directly, never on import.', tone: 'amber' },
              { id: 'out', label: 'Safe Reuse', sublabel: 'clean API functions', detail: 'Other scripts can import greet() without triggering side effects.', tone: 'sage' },
            ],
          },
          table: {
            headers: ['Concept', 'Syntax / Behavior', 'Key Takeaway'],
            rows: [
              ['Comments', '# single-line (ignored)', 'Stripped completely by the interpreter — explain WHY, not what'],
              ['Docstrings', '"""first literal in def/class"""', 'Kept at runtime inside fn.__doc__ and shown by help(fn)'],
              ['input()', 'raw = input("Age: ")', 'Always returns str — cast with int() / float() before math'],
              ['Escape chars', '\\n newline, \\t tab, \\" quote', 'Format output strings or use raw strings r"C:\\path"'],
              ['pip install', 'pip install package_name', 'Installs third-party libraries into your active venv'],
              ['__main__ guard', 'if __name__ == "__main__":', 'Prevents test/demo code from running when imported'],
            ],
          },
          callout: {
            kind: 'warning',
            title: 'Two Classic Beginner Traps',
            body: '1) input("a") + input("b") concatenates strings ("10" + "20" = "1020") instead of adding! Cast to int() or float(). 2) Mixing tabs and spaces triggers IndentationError — stick to 4 spaces per block.',
          },
          checklist: [
            { label: 'Figure Note — Quotes Trick', body: 'Wrap text containing apostrophes in double quotes ("Python\'s power") and text with double quotes in single quotes (\'Say "Hi"\').' },
            { label: 'Figure Note — Who Uses Python', body: 'Backend APIs (Instagram, Spotify), Data/ML (Netflix, Uber, OpenAI), Automation & DevOps scripts (Google, Dropbox).' },
            { label: 'Built-in Modules', body: 'math gives sqrt(), pi, ceil(), floor(), sin(); random gives randint(1, 6) for dice rolls and shuffling.' },
          ],
          codeExamples: [
            {
              filename: 'calculator_cli.py',
              label: 'Full Calculator + Dice',
              snippet: `import math
import random

def run_calculator() -> None:
    """Interactive arithmetic + scientific calculator with dice roll."""
    a = float(input("Enter first number: "))   # e.g. 16
    b = float(input("Enter second number: "))  # e.g. 4
    print(f"Add: {a + b}, Sub: {a - b}, Mul: {a * b}")
    print(f"Div: {a / b if b != 0 else 'Cannot divide by zero'}")
    print(f"sqrt({a}) = {math.sqrt(a):.2f}, {a}^{b} = {math.pow(a, b):.2f}")
    print(f"Dice roll (1-6): {random.randint(1, 6)}")

if __name__ == "__main__":
    print("Docstring:", run_calculator.__doc__)
    run_calculator()

# Sample Run:
# Enter first number: 16
# Enter second number: 4
# Add: 20.0, Sub: 12.0, Mul: 64.0
# Div: 4.0
# sqrt(16) = 4.00, 16.0^4.0 = 65536.00
# Dice roll (1-6): 5`,
              note: 'Copy into calculator_cli.py and run with python calculator_cli.py to test real user input.',
            },
            {
              filename: 'greeting_module.py',
              label: 'greeting_module.py (__main__)',
              snippet: `print("Module is being loaded / executed")

def greet() -> None:
    print("Hello from greeting_module!")

if __name__ == "__main__":
    print("Running directly! __name__ =", __name__)
    greet()
else:
    print("Imported as a module! __name__ =", __name__)

# Run directly: python greeting_module.py
# -> Module is being loaded / executed
# -> Running directly! __name__ = __main__
# -> Hello from greeting_module!
#
# Import from another file: import greeting_module
# -> Module is being loaded / executed
# -> Imported as a module! __name__ = greeting_module`,
              note: 'Shows the exact behavior difference between running a file directly and importing it.',
            },
            {
              filename: 'typecast_escape.py',
              label: 'Typecasting & First Class',
              snippet: `# Typecasting prevents string concatenation bugs
raw_a = input("Enter integer A: ")   # e.g. 12
raw_b = input("Enter integer B: ")   # e.g. 8
print("As strings:", raw_a + raw_b)
print("As ints:   ", int(raw_a) + int(raw_b))
print("Escapes:\\tLine 1\\n\\tLine 2 \\"quoted\\"")

# Quick preview of Classes & __init__
class Service:
    def __init__(self, name: str, port: int) -> None:
        self.name = name
        self.port = port

    def info(self) -> str:
        return f"{self.name} listening on :{self.port}"

svc = Service("api-gateway", 8080)
print(svc.info())

# Sample Output (inputs 12, 8):
# As strings: 128
# As ints:    20
# api-gateway listening on :8080`,
            },
          ],
          docLinks: [
            { source: 'Reference', label: 'Python Tutorial — Introduction', url: `${PY_DOCS}introduction.html` },
          ],
        }
      ),

      makePyCoreLesson(
        'pydsa-python-core',
        'py-variables-types',
        2,
        'Variables, Core Data Types, Scope & f-strings',
        'Variables & Data Types',
        'Variables are labels pointing to typed objects in memory — covering naming rules, core types, local vs global scope, f-strings, and safe vs aliasing copies.',
        {
          sectionLabel: 'Python Core',
          notebookPath: '01_PythonTutorial/01_BasicPython/02_Variables.ipynb',
          difficulty: 'Beginner',
          readTime: '5 min read',
          leadParagraphs: [
            'In Python, variables are NOT fixed boxes — they are sticky-note labels attached to objects living on the heap. Reassigning a variable moves the sticky note; mutating a list changes the object itself.',
            'Interact with the Memory & Reference Lab below to see why int reassignment is safe while b = a on a list silently shares mutations.',
          ],
          widget: 'memory-refs',
          diagram: {
            caption: 'Python name-resolution scope order (LEGB) from inside a function outward.',
            steps: [
              { id: 'l', label: 'Local (L)', sublabel: 'inside def', detail: 'Variables created inside the current function call.', tone: 'sage' },
              { id: 'e', label: 'Enclosing (E)', sublabel: 'outer def', detail: 'Variables in parent nested functions (closures / nonlocal).', tone: 'sky' },
              { id: 'g', label: 'Global (G)', sublabel: 'module top', detail: 'Module-level names; mutating requires explicit global x.', tone: 'amber' },
              { id: 'b', label: 'Built-in (B)', sublabel: 'len, print, int', detail: 'Always available — avoid naming variables list, str, or sum!', tone: 'stone' },
            ],
          },
          table: {
            headers: ['Type', 'Example', 'Mutable?', 'Notes'],
            rows: [
              ['int', '42, -7', 'No', 'Arbitrary precision — never overflows in Python'],
              ['float', '3.14, 1e-4', 'No', 'IEEE 754 binary float (0.1 + 0.2 ≈ 0.30000000000000004)'],
              ['complex', '2 + 3j', 'No', '.real and .imag attributes built in'],
              ['bool', 'True, False', 'No', 'Subclass of int (True == 1, False == 0)'],
              ['NoneType', 'None', 'No', 'Represents absence of a value — check with is None'],
              ['str', '"python"', 'No', 'Indexed sequence of Unicode characters'],
            ],
          },
          callout: {
            kind: 'warning',
            title: 'Variable Naming Rules & Type Errors',
            body: 'Valid: snake_case, _private, user2. Invalid: 2age (starts with digit), my-age (hyphen), class (reserved keyword). Mixing "age: " + 25 raises TypeError — use f"age: {25}" instead!',
          },
          codeExamples: [
            {
              filename: 'variables_and_scope.py',
              label: 'Data Types, Scope & f-strings',
              snippet: `# Multiple assignment & swapping without a temp variable
x = y = z = 0
host, port = "localhost", 5432
host, port = port, host
print("Swapped:", host, port)

# Core types check
samples = [42, 3.14, 2 + 3j, True, None, "Python"]
for item in samples:
    print(f"{str(item):<8} -> {type(item).__name__}")

# Local vs global scope
counter = 10

def bump_global() -> None:
    global counter
    counter += 5
    local_note = "only visible inside"
    print("Inside:", counter, "|", local_note)

bump_global()
print("Outside:", counter)

# String repetition & safe f-string formatting
banner = "-" * 24
name = input("Your name: ")      # e.g. Alex
score = float(input("Score: "))  # e.g. 92.456
print(banner)
print(f"Learner: {name} | Score: {score:.1f}%")

# Sample Output:
# Swapped: 5432 localhost
# Inside: 15 | only visible inside
# Outside: 15
# ------------------------
# Learner: Alex | Score: 92.5%`,
            },
            {
              filename: 'typecasting_demo.py',
              label: 'Implicit vs Explicit Casting',
              snippet: `# Implicit casting: Python widens int -> float safely
a = 5
b = 2.5
c = a + b
print(c, type(c).__name__)  # 7.5 float

# Explicit casting with user input
qty = int(input("Items: "))         # e.g. 3
price = float(input("Price: "))     # e.g. 19.99
total = qty * price
print(f"Total = \${total:.2f} (rounded int: {int(total)})")

# Truthiness during bool() casting
for val in [0, 1, "", "hi", [], [1], None]:
    print(f"bool({val!r:<6}) = {bool(val)}")

# Sample Output (inputs 3, 19.99):
# 7.5 float
# Total = $59.97 (rounded int: 59)
# bool(0) = False, bool(1) = True, bool('') = False, bool('hi') = True`,
            },
          ],
          docLinks: [
            { source: 'Reference', label: 'Python Built-in Types', url: 'https://docs.python.org/3/library/stdtypes.html' },
          ],
        }
      ),

      makePyCoreLesson(
        'pydsa-python-core',
        'py-operators-walrus',
        3,
        'Operators, Precedence, Negative Modulo & Walrus :=',
        'Operators & Walrus :=',
        'Arithmetic, floor division with negatives, bitwise ops, membership/identity checks, operator precedence, rounding, and Python 3.8+ walrus :=.',
        {
          sectionLabel: 'Python Core',
          notebookPath: '01_PythonTutorial/01_BasicPython/03_Operators.ipynb',
          difficulty: 'Beginner',
          readTime: '4 min read',
          leadParagraphs: [
            'Operators look familiar until subtle Python rules bite you in interviews: ** evaluates right-to-left (2 ** 3 ** 2 = 512, not 64), round(2.5) uses banker’s rounding (2, nearest even), and -7 // 2 floors toward −∞ (−4, NOT −3).',
            'The Walrus operator := (Python 3.8+) lets you assign AND test a value inside an if or while expression, eliminating duplicate calls.',
          ],
          diagram: {
            caption: 'Operator precedence from highest (evaluated first) to lowest.',
            steps: [
              { id: 'p1', label: '( )', sublabel: 'parentheses', detail: 'Always wins — use parentheses to make intent unmistakable.', tone: 'sage' },
              { id: 'p2', label: '**', sublabel: 'right-to-left!', detail: '2 ** 3 ** 2 evaluates as 2 ** (3 ** 2) = 512.', tone: 'coral' },
              { id: 'p3', label: '* / // %', sublabel: 'multiplicative', detail: '/ always gives float; // floors toward negative infinity.', tone: 'amber' },
              { id: 'p4', label: '+ −', sublabel: 'additive', detail: 'Standard left-to-right addition and subtraction.', tone: 'sky' },
              { id: 'p5', label: '== in is / not / and / or', sublabel: 'logic last', detail: 'Comparisons bind tighter than not → and → or.', tone: 'stone' },
            ],
          },
          table: {
            headers: ['Family', 'Operators', 'Watch Out'],
            rows: [
              ['Arithmetic', '+ - * / // % **', '7 // 2 = 3, but -7 // 2 = -4 and -7 % 2 = 1'],
              ['Augmented', '+= -= *= //= **=', 'Mutates lists in place for += (unlike a = a + b)'],
              ['Rounding', 'round(), abs(), ceil(), floor()', 'round(2.5) == 2 and round(3.5) == 4 (even tie-break)'],
              ['Bitwise', '& | ^ ~ << >>', 'x & 1 checks odd/even; x << 1 multiplies by 2'],
              ['Membership', 'in, not in', 'O(n) on list, O(1) avg on set/dict keys'],
              ['Identity', 'is, is not', 'Compare memory identity (use for None), NOT values'],
              ['Walrus', ':=', 'Assign + return inside while/if: while (line := input()) != "q":'],
            ],
          },
          codeExamples: [
            {
              filename: 'operators_full.py',
              label: 'Precedence, Negatives & Rounding',
              snippet: `import math

n = int(input("Enter an integer (try -7): "))  # e.g. -7
print(f"{n} // 2 = {n // 2}, {n} % 2 = {n % 2}")
print("Check identity n == (n//2)*2 + (n%2):", n == (n // 2) * 2 + (n % 2))

# Precedence: ** is RIGHT-to-LEFT
print("2 ** 3 ** 2 =", 2 ** 3 ** 2)     # 512
print("(2 ** 3) ** 2 =", (2 ** 3) ** 2) # 64

# Rounding differences
for val in [2.5, 3.5, 2.9, -2.1]:
    print(f"val={val:>4} -> round={round(val):>2}, ceil={math.ceil(val):>2}, floor={math.floor(val):>2}")

# Bitwise on 5 (0101) & 3 (0011)
a, b = 5, 3
print(f"AND={a&b}, OR={a|b}, XOR={a^b}, 5<<1={a<<1}, 5>>1={a>>1}")
print("Is 7 odd via bitmask?", bool(7 & 1))

# Sample Output (input -7):
# -7 // 2 = -4, -7 % 2 = 1
# Check identity n == (n//2)*2 + (n%2): True
# 2 ** 3 ** 2 = 512
# (2 ** 3) ** 2 = 64`,
            },
            {
              filename: 'walrus_and_identity.py',
              label: 'Walrus :=, in & is',
              snippet: `# Identity vs Equality
list1 = [1, 2, 3]
list2 = [1, 2, 3]
print("list1 == list2:", list1 == list2)  # True (same values)
print("list1 is list2:", list1 is list2)  # False (different objects)

# Membership check
allowed_roles = {"admin", "editor", "viewer"}
role = input("Role (admin/editor/guest): ")  # e.g. admin
print("Allowed?", role in allowed_roles)

# Walrus operator := (assign and check in one expression)
nums = [12, 45, 7, 89, 23]
if (size := len(nums)) > 3:
    print(f"List is large enough ({size} items)")

print("Stream until 'q':")
items = []
while (entry := input("> ")) != "q":  # enter: hi, py, q
    items.append(entry)
print("Collected:", items)

# Sample Output (inputs: admin, hi, py, q):
# Allowed? True
# List is large enough (5 items)
# Collected: ['hi', 'py']`,
            },
          ],
          docLinks: [
            { source: 'Reference', label: 'Python Expressions & Precedence', url: 'https://docs.python.org/3/reference/expressions.html#operator-precedence' },
          ],
        }
      ),

      makePyCoreLesson(
        'pydsa-python-core',
        'py-conditionals-match',
        4,
        'Conditionals, Buggy elif Bounds, Ternary & match/case',
        'Conditionals & match/case',
        'Branch cleanly with if/elif/else, fix overlapping boundary bugs, write ternary expressions, evaluate truthiness, and use Python 3.10+ match/case.',
        {
          sectionLabel: 'Python Core',
          notebookPath: '01_PythonTutorial/01_BasicPython/04_Condition.ipynb',
          difficulty: 'Beginner',
          readTime: '4 min read',
          leadParagraphs: [
            'Conditional branching acts like a train track switch: Python tests conditions top-to-bottom and takes the FIRST branch that evaluates to True — skipping every remaining elif and else.',
            'Because only the first match runs, overlapping ranges (like <= 12 followed by >= 12) silently create dead code!',
          ],
          diagram: {
            caption: 'Top-down single-match evaluation inside an if / elif / else chain.',
            steps: [
              { id: 'c1', label: 'Validate Range', sublabel: '< 0 or > 24', detail: 'Guard invalid inputs first before evaluating business rules.', tone: 'coral' },
              { id: 'c2', label: 'Mutually Exclusive', sublabel: 'elif <= 12, <= 17', detail: 'Tight upper bounds eliminate overlapping dead branches.', tone: 'sky' },
              { id: 'c3', label: 'Default else', sublabel: 'catch remaining', detail: 'Handles every remaining valid case cleanly without silent drops.', tone: 'sage' },
            ],
          },
          callout: {
            kind: 'warning',
            title: 'Real Bug: Overlapping elif Boundaries',
            body: 'Writing `elif time >= 3 and time <= 12:` then `elif time >= 12 and time <= 17:` makes `time == 12` match the FIRST branch forever. Clean fix: validate bounds once (`if time < 0 or time > 24`), then use ordered thresholds (`<= 2`, `<= 12`, `<= 17`, `<= 19`, `else`).',
          },
          table: {
            headers: ['Falsy Values (evaluate False)', 'Truthy Values (evaluate True)'],
            rows: [
              ['False, None', 'True'],
              ['0, 0.0, 0j', 'Any non-zero number (1, -5, 0.1)'],
              ['"", [], (), {}, set()', 'Non-empty string, list, tuple, dict, set'],
            ],
          },
          codeExamples: [
            {
              filename: 'conditionals_clean.py',
              label: 'Clean Greeting + Leap Year + Loan',
              snippet: `# 1. Fixed non-overlapping time greeting
time_hr = int(input("Enter hour (0-24): "))  # e.g. 17
if time_hr < 0 or time_hr > 24:
    print("Invalid time")
elif time_hr <= 2 or time_hr >= 20:
    print("Good Night!")
elif time_hr <= 12:
    print("Good Morning!")
elif time_hr <= 17:
    print("Good Afternoon!")
else:
    print("Good Evening!")

# 2. Leap year rule
year = int(input("Enter year: "))  # e.g. 2024
is_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)
print(f"{year} leap year? {is_leap}")

# 3. Loan down payment + Ternary shorthand
price = 100_000
good_credit = input("Good credit? (y/n): ").lower() == "y"  # e.g. y
down = price * (0.10 if good_credit else 0.20)
print(f"Down payment: \${down:,.0f}")

# Sample Output (inputs: 17, 2024, y):
# Good Afternoon!
# 2024 leap year? True
# Down payment: $10,000`,
            },
            {
              filename: 'match_case_and_truthy.py',
              label: 'match/case (3.10+) & Truthiness',
              snippet: `# Structural pattern matching with guard clause
code = int(input("Enter status value (0, 4, 7, 25): "))  # e.g. 7
match code:
    case 0:
        print("Zero — exact match")
    case 4:
        print("Four — exact match")
    case _ if code < 10:
        print(f"{code} is < 10 (and not 0 or 4)")
    case _:
        print(f"Fallback value: {code}")

# Idiomatic None and empty-container checks
result = None
items = []
print("Is None?", result is None)
print("Has items?", bool(items))

for v in [0, 1, "", "hi", [], [1], {}, {"a": 1}, None]:
    print(f"{v!r:<8} -> {'truthy' if v else 'falsy'}")

# Sample Output (input 7):
# 7 is < 10 (and not 0 or 4)
# Is None? True
# Has items? False`,
            },
          ],
          docLinks: [
            { source: 'Reference', label: 'Python Control Flow (if / match)', url: `${PY_DOCS}controlflow.html` },
          ],
        }
      ),

      makePyCoreLesson(
        'pydsa-python-core',
        'py-strings-slicing',
        5,
        'Strings, Slicing Lab, Methods, itertools & LeetCode',
        'Strings & Slicing',
        'Immutable Unicode sequences: positive/negative slicing, case/search/validation/cleaning methods, join/split, itertools, and 4 full LeetCode string solutions.',
        {
          sectionLabel: 'Python Core',
          notebookPath: '01_PythonTutorial/01_BasicPython/05_String.ipynb',
          difficulty: 'Beginner–Intermediate',
          readTime: '6 min read',
          leadParagraphs: [
            'Strings are immutable sequences of characters — every method like .upper(), .replace(), or .strip() returns a brand-new string instead of changing the original in place.',
            'Drag start, stop, and step below to master Python slicing before jumping into the full LeetCode programs (Defanging IP, Valid Palindrome, Reverse Words, Length of Last Word).',
          ],
          widget: 'string-slicing',
          table: {
            headers: ['Category', 'Methods', 'Key Behavior'],
            rows: [
              ['Case', 'lower(), upper(), title(), capitalize()', 'capitalize() uppercases ONLY index 0, lowercases rest'],
              ['Search', 'find(), index(), count(), in', 'find() returns -1 if missing; index() raises ValueError!'],
              ['Validation', 'isdigit(), isalpha(), isalnum(), isspace()', 'Return bool — great for input sanitization'],
              ['Clean / Split', 'strip(), lstrip(), rstrip(), replace(), split(), join()', 'split() with no args collapses multiple spaces'],
              ['Formatting', 'f-strings, .format(), ord(), chr()', 'ord("a")=97, ord("A")=65, ord("0")=48'],
            ],
          },
          callout: {
            kind: 'warning',
            title: 'The `in` Substring Trap',
            body: '"cat" in "scatter" is True! `in` checks substring presence, NOT whole words. To check whole words, split first: "cat" in "the scatter plot".split() -> False.',
          },
          codeExamples: [
            {
              filename: 'string_methods_demo.py',
              label: 'Methods, split/join & itertools',
              snippet: `import itertools

raw = input("Enter a messy sentence: ")  # e.g. "  python   IS  fun!  "
clean = raw.strip()
print("lower:", clean.lower())
print("title:", clean.title())
print("capitalize:", clean.capitalize())
print("words:", clean.split())
print("joined:", "-".join(clean.split()))
print("find('IS'):", clean.find("IS"), "| find('missing'):", clean.find("missing"))
print("substring trap:", "cat" in "scatter", "| word check:", "cat" in "scatter".split())

# itertools quick tour
evens = list(itertools.islice(itertools.count(10, 2), 4))
cycled = list(itertools.islice(itertools.cycle(["A", "B", "C"]), 5))
print("itertools.count:", evens)
print("itertools.cycle:", cycled)

# Sample Output:
# words: ['python', 'IS', 'fun!']
# joined: python-IS-fun!
# itertools.count: [10, 12, 14, 16]
# itertools.cycle: ['A', 'B', 'C', 'A', 'B']`,
            },
            {
              filename: 'leetcode_strings.py',
              label: '4 Full LeetCode String Solutions',
              snippet: `def defang_ip(address: str) -> str:
    return "".join("[.]" if ch == "." else ch for ch in address)

def is_alnum(ch: str) -> bool:
    code = ord(ch)
    return 97 <= code <= 122 or 65 <= code <= 90 or 48 <= code <= 57

def valid_palindrome(s: str) -> bool:
    s = s.lower()
    i, j = 0, len(s) - 1
    while i < j:
        if not is_alnum(s[i]):
            i += 1
        elif not is_alnum(s[j]):
            j -= 1
        elif s[i] == s[j]:
            i, j = i + 1, j - 1
        else:
            return False
    return True

def reverse_words(s: str) -> str:
    words = s.strip().split()
    i, j = 0, len(words) - 1
    while i < j:
        words[i], words[j] = words[j], words[i]
        i, j = i + 1, j - 1
    return " ".join(words)

def length_of_last_word(s: str) -> int:
    return len(s.strip().split()[-1]) if s.strip() else 0

if __name__ == "__main__":
    ip = input("IP to defang: ") or "255.100.50.0"
    pal = input("Palindrome text: ") or "A man, a plan, a canal: Panama"
    sent = input("Sentence to reverse: ") or "  the sky   is blue  "
    print("Defanged:", defang_ip(ip))
    print("Valid palindrome:", valid_palindrome(pal))
    print("Reversed words:", reverse_words(sent))
    print("Last word length:", length_of_last_word(sent))`,
              note: 'Press Enter to run the default sample inputs or type your own strings.',
            },
          ],
          practiceLinks: [
            { num: '01', title: '1108. Defanging an IP Address', url: 'https://leetcode.com/problems/defanging-an-ip-address/' },
            { num: '02', title: '125. Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' },
            { num: '03', title: '151. Reverse Words in a String', url: 'https://leetcode.com/problems/reverse-words-in-a-string/' },
            { num: '04', title: '58. Length of Last Word', url: 'https://leetcode.com/problems/length-of-last-word/' },
          ],
          docLinks: [
            { source: 'Reference', label: 'Python String Methods', url: 'https://docs.python.org/3/library/stdtypes.html#string-methods' },
          ],
        }
      ),

      makePyCoreLesson(
        'pydsa-python-core',
        'py-loops-patterns',
        6,
        'Loops, range(), Digit Extraction, Patterns & LeetCode',
        'Loops, Digits & Patterns',
        'Master for/while/else loops, break vs continue, infinite-loop bugs, O(log n) digit extraction, Armstrong & O(√n) divisors, patterns, and 7 LeetCode loop problems.',
        {
          sectionLabel: 'Python Core',
          notebookPath: '01_PythonTutorial/01_BasicPython/07_Loops.ipynb',
          difficulty: 'Beginner–Intermediate',
          readTime: '6 min read',
          leadParagraphs: [
            'Use a for loop when you know the sequence or count ahead of time (range(start, stop, step) where stop is EXCLUSIVE). Use a while loop when repetition depends on a condition changing dynamically — and always update the loop variable so you never trigger an infinite loop!',
            'Python also has a unique for/while ... else block: the else branch runs ONLY if the loop finished normally WITHOUT hitting break.',
          ],
          diagram: {
            caption: 'O(log n) digit-extraction loop — peel one digit per step with % 10 and //= 10.',
            steps: [
              { id: 'd1', label: 'while n > 0', sublabel: 'digits remain', detail: 'A 4-digit number takes only 4 iterations — O(log₁₀ n)!', tone: 'stone' },
              { id: 'd2', label: 'digit = n % 10', sublabel: 'peel last digit', detail: '5183 % 10 yields 3.', tone: 'sky' },
              { id: 'd3', label: 'Process digit', sublabel: 'sum / rev / pow', detail: 'Build reversed int (rev = rev * 10 + digit) or add digit**nod.', tone: 'amber' },
              { id: 'd4', label: 'n //= 10', sublabel: 'shrink number', detail: '5183 // 10 becomes 518; terminates cleanly at 0.', tone: 'sage' },
            ],
          },
          table: {
            headers: ['Construct', 'When to Use', 'Key Detail'],
            rows: [
              ['for x in seq', 'Known sequence or count', 'range(1, 9) yields 1..8 (stop exclusive)'],
              ['while cond', 'Condition-driven repetition', 'Forgetting i += 1 causes an infinite loop'],
              ['break', 'Exit loop immediately', 'Skips the optional loop else: block!'],
              ['continue', 'Skip rest of current iteration', 'Still counts toward loop iterations'],
              ['loop ... else', 'Search / validation loops', 'Runs ONLY when loop ended without break'],
            ],
          },
          codeExamples: [
            {
              filename: 'loops_and_leetcode.py',
              label: 'LeetCode Loop Solutions (7)',
              snippet: `def fizzbuzz(n: int) -> list[str]:
    # Fixed: appends to ans instead of printing mid-loop!
    ans = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            ans.append("FizzBuzz")
        elif i % 3 == 0:
            ans.append("Fizz")
        elif i % 5 == 0:
            ans.append("Buzz")
        else:
            ans.append(str(i))
    return ans

def count_odds(low: int, high: int) -> int:
    return ((high + 1) // 2) - (low // 2)  # O(1) formula!

def smaller_numbers_than_current(nums: list[int]) -> list[int]:
    return [sum(1 for x in nums if x < cur) for cur in nums]

def count_digits_divide(num: int) -> int:
    temp, count = num, 0
    while temp > 0:
        d = temp % 10
        if d != 0 and num % d == 0:
            count += 1
        temp //= 10
    return count

def is_palindrome_num(num: int) -> bool:
    if num < 0:
        return False
    temp, rev = num, 0
    while temp > 0:
        rev = rev * 10 + (temp % 10)
        temp //= 10
    return rev == num

def subtract_product_and_sum(num: int) -> int:
    temp, prod, total = num, 1, 0
    while temp > 0:
        r = temp % 10
        prod *= r
        total += r
        temp //= 10
    return prod - total

def kids_with_candies(candies: list[int], extra: int) -> list[bool]:
    best = max(candies)
    return [c + extra >= best for c in candies]

if __name__ == "__main__":
    n = int(input("FizzBuzz N (default 15): ") or "15")
    print("LC 412:", fizzbuzz(n))
    print("LC 1523 count_odds(3, 7):", count_odds(3, 7))
    print("LC 1365 smaller:", smaller_numbers_than_current([8, 1, 2, 2, 3]))
    print("LC 2520 digits divide 121:", count_digits_divide(121))
    print("LC 9 palindrome 212:", is_palindrome_num(212))
    print("LC 1281 prod-sum(234):", subtract_product_and_sum(234))
    print("LC 1431 candies:", kids_with_candies([2, 3, 5, 1, 3], 3))`,
              note: 'Collects results cleanly in a list before returning, with sample inputs for all 7 problems.',
            },
            {
              filename: 'digits_armstrong_divisors.py',
              label: 'Armstrong, O(√n) Divisors & Sentinels',
              snippet: `from math import isqrt

def is_armstrong(num: int) -> bool:
    n, total = num, 0
    nod = len(str(num))
    while num > 0:
        d = num % 10
        total += d ** nod
        num //= 10
    return total == n

def divisors_optimal(num: int) -> list[int]:
    # O(sqrt(n)): every factor i pairs with num // i
    out = []
    for i in range(1, isqrt(num) + 1):
        if num % i == 0:
            out.append(i)
            if num // i != i:
                out.append(num // i)
    return sorted(out)

if __name__ == "__main__":
    val = int(input("Check number (e.g. 153 or 100): ") or "153")
    print(f"Armstrong({val})? {is_armstrong(val)}")
    print(f"Divisors({val}): {divisors_optimal(val)}")

    # Sentinel loop: skip negatives (continue), stop at 0 (break)
    total = 0
    print("Enter numbers (negatives skipped, 0 stops):")
    while True:
        x = int(input("> ") or "0")
        if x == 0:
            break
        if x < 0:
            continue
        total += x
    print("Positive sum:", total)`,
            },
            {
              filename: 'patterns_nested_loops.py',
              label: 'Numeric & Star Patterns',
              snippet: `def print_patterns(n: int) -> None:
    print("1) Right triangle numbers:")
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            print(j, end=" ")
        print()

    print("\\n2) Repeated row number:")
    for i in range(1, n + 1):
        print((f"{i} ") * i)

    print("\\n3) Right-aligned pyramid stars:")
    for i in range(1, n + 1):
        spaces = " " * (n - i)
        stars = "*" * (2 * i - 1)
        print(spaces + stars)

    print("\\n4) Inverted triangle:")
    for i in range(n, 0, -1):
        print("* " * i)

if __name__ == "__main__":
    rows = int(input("Rows (default 4): ") or "4")
    print_patterns(rows)`,
            },
          ],
          practiceLinks: [
            { num: '01', title: '412. Fizz Buzz', url: 'https://leetcode.com/problems/fizz-buzz/' },
            { num: '02', title: '1523. Count Odd Numbers in an Interval Range', url: 'https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/' },
            { num: '03', title: '1365. How Many Numbers Are Smaller Than the Current Number', url: 'https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/' },
            { num: '04', title: '2520. Count the Digits That Divide a Number', url: 'https://leetcode.com/problems/count-the-digits-that-divide-a-number/' },
            { num: '05', title: '9. Palindrome Number', url: 'https://leetcode.com/problems/palindrome-number/' },
            { num: '06', title: '1281. Subtract the Product and Sum of Digits of an Integer', url: 'https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/' },
            { num: '07', title: '1431. Kids With the Greatest Number of Candies', url: 'https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/' },
          ],
          docLinks: [
            { source: 'Reference', label: 'Python range() & Loop Clauses', url: `${PY_DOCS}controlflow.html#break-and-continue-statements-and-else-clauses-on-loops` },
          ],
        }
      ),
    ],
  },
];
