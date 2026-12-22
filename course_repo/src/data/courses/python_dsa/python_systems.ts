import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'systems_demo.py', snippet: '' };

function makeSysLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'pydsa-python-systems',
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

export const PYTHON_SYSTEMS_MODULE: Module = {
  id: 'pydsa-python-systems',
  order: 7,
  title: 'Exceptions, File I/O, Concurrency & Interviews',
  shortTitle: 'Exceptions, I/O & Threads',
  description:
    'Write resilient, production-ready Python by mastering error handling, working safely with files and structured data, understanding concurrency and parallelism, and preparing for core Python interview questions.',
  tone: 'coral',
  lessons: [
    makeSysLesson(
      'py-exception-handling',
      1,
      'Exception Handling: try / except / else / finally & Custom Errors',
      'Exception Handling',
      'Handle failures gracefully without swallowing bugs: avoid bare except:, move success logic into else:, clean up in finally:, and raise domain-specific custom exceptions.',
      {
        sectionLabel: 'Exceptions, I/O & Threads',
        notebookPath: '01_PythonTutorial/03_AdvancePython/24_ExceptionHandling.ipynb',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        leadParagraphs: [
          'Think of try / except like a safety net under a tightrope walker: risky code runs inside try, specific recovery handles expected failures inside except, else runs ONLY if no error occurred, and finally ALWAYS executes to clean up resources.',
        ],
        diagram: {
          caption: 'Exact execution flow of Python’s four-part exception block.',
          steps: [
            { id: 'try', label: 'try:', sublabel: 'risky line(s)', detail: 'Keep try blocks small so you catch only the line you expect to fail.', tone: 'sky' },
            { id: 'exc', label: 'except Err as e:', sublabel: 'on match only', detail: 'Catch specific types — NEVER bare except: which hides Ctrl+C!', tone: 'coral' },
            { id: 'els', label: 'else:', sublabel: 'only if NO error', detail: 'Keep success logic out of try so it cannot be accidentally caught.', tone: 'sage' },
            { id: 'fin', label: 'finally:', sublabel: 'always runs', detail: 'Closes locks/files/sockets even after return or exception.', tone: 'amber' },
          ],
        },
        callout: {
          kind: 'warning',
          title: 'The Bare `except:` Trap',
          body: 'Bare `except:` catches SystemExit and KeyboardInterrupt too, making Ctrl+C unusable and silencing real bugs. Always catch specific exceptions first, or fall back to `except Exception as e:` at a top boundary.',
        },
        codeExamples: [
          {
            filename: 'exceptions_full_demo.py',
            label: 'Specific, else, finally & Custom',
            snippet: `class InsufficientBalanceError(Exception):
    """Domain-specific exception carrying structured context."""
    def __init__(self, balance: float, requested: float) -> None:
        self.balance = balance
        self.requested = requested
        super().__init__(f"Requested \${requested:.2f}, but only \${balance:.2f} available.")

def parse_and_divide(raw_a: str, raw_b: str) -> float | None:
    try:
        a, b = float(raw_a), float(raw_b)
        result = a / b
    except ValueError as e:
        print(f"Bad number input: {e}")
        return None
    except ZeroDivisionError:
        print("Cannot divide by zero.")
        return None
    else:
        print(f"Success -> {a} / {b} = {result:.2f}")
        return result
    finally:
        print("  [finally] cleanup complete")

def withdraw(balance: float, amount: float) -> float:
    if amount <= 0:
        raise ValueError("Withdrawal amount must be positive")
    if amount > balance:
        raise InsufficientBalanceError(balance, amount)
    return balance - amount

if __name__ == "__main__":
    a = input("Numerator (default 10): ").strip() or "10"
    b = input("Denominator (try 0 or 'x', default 2): ").strip() or "2"
    parse_and_divide(a, b)
    try:
        print("New balance:", withdraw(100.0, 150.0))
    except InsufficientBalanceError as err:
        print("Caught custom error:", err)`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Errors & Exceptions', url: 'https://docs.python.org/3/tutorial/errors.html' },
        ],
      }
    ),

    makeSysLesson(
      'py-file-handling',
      2,
      'File Handling: Modes, seek/tell, EAFP, CSV, JSON & pathlib',
      'File I/O, CSV, JSON & pathlib',
      'Safe context-managed I/O with `with open()`, all file modes (`r/w/a/x/+`), binary, EAFP vs LBYL, CSV DictReader/DictWriter, JSON, and `os` vs `pathlib`.',
      {
        sectionLabel: 'Exceptions, I/O & Threads',
        notebookPath: '01_PythonTutorial/03_AdvancePython/25_FileHandling.ipynb',
        difficulty: 'Intermediate',
        readTime: '6 min read',
        leadParagraphs: [
          'Always open files using `with open(...) as f:` — Python guarantees the file descriptor closes automatically even if an exception fires mid-read.',
          'Prefer Python’s EAFP ("Easier to Ask Forgiveness than Permission") style — try opening and catch FileNotFoundError — instead of checking os.path.exists() first (which can race with deletions).',
        ],
        table: {
          headers: ['Mode', 'Creates if Missing?', 'Truncates Existing?', 'Allows'],
          rows: [
            ['r', 'No (FileNotFoundError)', 'No', 'Read only'],
            ['w', 'Yes', 'YES — wipes file!', 'Write only'],
            ['a', 'Yes', 'No (appends to end)', 'Write only'],
            ['x', 'Yes (fails if exists!)', 'No', 'Exclusive create + write'],
            ['r+ / w+ / a+', 'r+: No · w+/a+: Yes', 'w+: YES', 'Read AND write'],
            ['rb / wb', 'Same as r/w', 'Same as r/w', 'Raw bytes (images, models, .bin)'],
          ],
        },
        codeExamples: [
          {
            filename: 'file_modes_seek_json_csv.py',
            label: 'with, seek/tell, CSV & JSON',
            snippet: `import csv
import json
from pathlib import Path

if __name__ == "__main__":
    data_dir = Path("demo_io_out")
    data_dir.mkdir(parents=True, exist_ok=True)

    # 1. Text write + read + seek/tell
    notes = data_dir / "notes.txt"
    note_text = input("Write a short note (default 'hello python io'): ").strip() or "hello python io"
    with notes.open("w", encoding="utf-8") as f:
        f.write(note_text + "\\nline two\\n")
    with notes.open("r", encoding="utf-8") as f:
        first5 = f.read(5)
        pos = f.tell()
        f.seek(0)
        print(f"First 5: {first5!r} (pos={pos}) | Full len after seek(0): {len(f.read())}")

    # 2. CSV with DictWriter / DictReader
    csv_path = data_dir / "students.csv"
    rows = [{"name": "Alex", "score": 92}, {"name": "Maya", "score": 97}]
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["name", "score"])
        writer.writeheader()
        writer.writerows(rows)
    with csv_path.open("r", encoding="utf-8") as f:
        print("CSV rows:", list(csv.DictReader(f)))

    # 3. JSON dump/load vs dumps/loads
    json_path = data_dir / "settings.json"
    cfg = {"model": "llama-3", "temperature": 0.2, "retries": 3}
    json_path.write_text(json.dumps(cfg, indent=2), encoding="utf-8")
    loaded = json.loads(json_path.read_text(encoding="utf-8"))
    print("JSON loaded:", loaded)

    # 4. EAFP missing-file guard
    try:
        (data_dir / "missing.txt").read_text(encoding="utf-8")
    except (FileNotFoundError, IsADirectoryError, PermissionError, UnicodeDecodeError) as e:
        print("EAFP caught cleanly:", type(e).__name__)`,
          },
          {
            filename: 'os_vs_pathlib.py',
            label: 'os vs pathlib Side-by-Side',
            snippet: `import os
import shutil
from pathlib import Path

if __name__ == "__main__":
    # pathlib (modern, readable object API)
    base = Path("sandbox_paths/sub/deep")
    base.mkdir(parents=True, exist_ok=True)
    p = base / "temp.txt"
    p.write_text("created via pathlib", encoding="utf-8")
    renamed = p.with_name("moved.txt")
    p.rename(renamed)
    print("Exists?", renamed.exists(), "| Parent:", renamed.parent)

    # Copy multiple files safely with one with statement
    dst = base / "copy.txt"
    with renamed.open("r", encoding="utf-8") as src_f, dst.open("w", encoding="utf-8") as dst_f:
        dst_f.write(src_f.read().upper())
    print("Copied content:", dst.read_text(encoding="utf-8"))

    # Cleanup non-empty directory tree with shutil.rmtree (rmdir fails on non-empty!)
    shutil.rmtree("sandbox_paths")
    print("Cleaned up! cwd still:", os.getcwd())`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python pathlib Documentation', url: 'https://docs.python.org/3/library/pathlib.html' },
        ],
      }
    ),

    makeSysLesson(
      'py-multithreading-gil',
      3,
      'Multithreading, The GIL, Multiprocessing & Synchronization',
      'Threads, GIL & Multiprocessing',
      'Process vs Thread, start() vs run(), why the GIL blocks CPU-bound threads, multiprocessing for true parallelism, Lock, Semaphore, Event, Queue, and ThreadPoolExecutor.',
      {
        sectionLabel: 'Exceptions, I/O & Threads',
        notebookPath: '01_PythonTutorial/03_AdvancePython/26_Multithreading.ipynb',
        difficulty: 'Advanced',
        readTime: '6 min read',
        leadParagraphs: [
          'A Process is an isolated kitchen with its own memory and GIL; Threads are multiple chefs inside the same kitchen sharing memory. Because CPython’s GIL allows only one thread to execute Python bytecode at a time, threads shine on I/O-bound waits (APIs, disks) while multiprocessing wins CPU-bound loops.',
          'Toggle I/O-Bound vs CPU-Bound below to visualize the GIL timeline immediately.',
        ],
        widget: 'gil-concurrency',
        table: {
          headers: ['Primitive', 'Purpose', 'When to Use'],
          rows: [
            ['start() vs run()', 'start() spawns OS thread; run() stays on main thread!', 'ALWAYS call t.start() + t.join()'],
            ['Lock', 'Mutual exclusion (1 thread in critical section)', 'Fix race conditions on shared balance/counters'],
            ['Semaphore(k)', 'Allow up to k concurrent threads', 'Rate-limit API calls or DB pool connections'],
            ['Event', 'Boolean signal flag across threads', 'Notify workers when config/shutdown is ready'],
            ['threading.local()', 'Thread-isolated storage', 'Per-request trace IDs / DB sessions'],
            ['queue.Queue', 'Thread-safe FIFO producer-consumer', 'Work queues without manual locks'],
            ['daemon=True', 'Dies automatically when main exits', 'Background heartbeats / metrics flushers'],
            ['ThreadPoolExecutor', 'Reusable managed thread pool', 'Cleanest API for parallel I/O fan-out'],
          ],
        },
        callout: {
          kind: 'warning',
          title: 'macOS / Windows Multiprocessing Spawn Rule',
          body: 'Always guard multiprocessing.Process / Pool scripts with `if __name__ == "__main__":` inside a real .py file — otherwise spawned child processes re-import the module recursively and crash!',
        },
        codeExamples: [
          {
            filename: 'lock_queue_pool.py',
            label: 'Lock, Queue & ThreadPoolExecutor',
            snippet: `from concurrent.futures import ThreadPoolExecutor
import queue
import threading
import time

# 1. Fixing a race condition with Lock
balance = 100
lock = threading.Lock()

def withdraw_safe(amount: int) -> None:
    global balance
    with lock:
        if balance >= amount:
            time.sleep(0.01)  # simulates I/O gap that exposes race without Lock!
            balance -= amount

# 2. Producer-Consumer with thread-safe Queue
def producer_consumer_demo() -> list[int]:
    q: queue.Queue[int | None] = queue.Queue()
    results: list[int] = []
    def producer():
        for i in range(1, 5):
            q.put(i)
        q.put(None)  # sentinel stops consumer
    def consumer():
        while (item := q.get()) is not None:
            results.append(item * 10)
    tp = threading.Thread(target=producer)
    tc = threading.Thread(target=consumer)
    tp.start(); tc.start(); tp.join(); tc.join()
    return results

# 3. Clean I/O fan-out with ThreadPoolExecutor
def fetch_url(url: str) -> str:
    time.sleep(0.15)
    return f"200 OK <- {url}"

if __name__ == "__main__":
    t1 = threading.Thread(target=withdraw_safe, args=(50,))
    t2 = threading.Thread(target=withdraw_safe, args=(50,))
    t1.start(); t2.start(); t1.join(); t2.join()
    print("Safe balance (expected 0):", balance)
    print("Queue results:", producer_consumer_demo())
    urls = ["api/users", "api/orders", "api/metrics"]
    with ThreadPoolExecutor(max_workers=3) as pool:
        print("Pool responses:", list(pool.map(fetch_url, urls)))`,
          },
          {
            filename: 'multiprocessing_cpu.py',
            label: 'Multiprocessing (CPU-Bound)',
            snippet: `from concurrent.futures import ProcessPoolExecutor
import time

def heavy_sum(n: int) -> int:
    total = 0
    for i in range(n):
        total += i * i
    return total

if __name__ == "__main__":
    n = int(input("Loop iterations per task (default 2000000): ").strip() or "2000000")
    t0 = time.perf_counter()
    seq = [heavy_sum(n), heavy_sum(n)]
    print(f"Sequential: {time.perf_counter() - t0:.2f}s")

    t1 = time.perf_counter()
    with ProcessPoolExecutor(max_workers=2) as pool:
        par = list(pool.map(heavy_sum, [n, n]))
    print(f"Multiprocess (2 cores): {time.perf_counter() - t1:.2f}s | Match={seq == par}")`,
            note: 'Run from a real .py file (not inline notebook cell) so macOS/Windows spawn works cleanly.',
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python concurrent.futures Docs', url: 'https://docs.python.org/3/library/concurrent.futures.html' },
        ],
      }
    ),

    makeSysLesson(
      'py-core-interviews',
      4,
      'Python Core Interview Traps: Copy, is/==, References & Type Hints',
      'Core Python Interviews',
      'Master five classic Python interview concepts with runnable proofs: shallow vs deep copy, identity vs equality, pass-by-object-reference, mutating vs rebinding, and runtime behavior of type annotations.',
      {
        sectionLabel: 'Exceptions, I/O & Threads',
        notebookPath: '01_PythonTutorial/03_AdvancePython/20_Interview_python.ipynb',
        difficulty: 'Advanced',
        readTime: '5 min read',
        leadParagraphs: [
          'These five questions separate surface-level Python coders from engineers who truly understand Python’s object model. Test aliasing, shallow copy, and deep copy interactively below.',
        ],
        widget: 'memory-refs',
        table: {
          headers: ['Interview Topic', 'One-Line Core Rule'],
          rows: [
            ['Shallow vs Deep copy', 'copy() clones outer shell only (nested objects stay shared!); deepcopy() clones everything'],
            ['is vs ==', '== compares VALUES; `is` compares memory identity id(a) == id(b) (use `is None`)'],
            ['Pass-by-object-reference', 'Python passes references to objects — mutating affects caller; rebinding does NOT'],
            ['x += y vs x = x + y', 'On lists, += MUTATES in place (same id); x = x + y REBINDS to a brand-new list'],
            ['Type annotations', 'Hints are NEVER enforced at runtime — inspect via fn.__annotations__, verify with mypy'],
          ],
        },
        codeExamples: [
          {
            filename: 'interview_deep_dive.py',
            label: 'All 5 Interview Proofs (Runnable)',
            snippet: `import copy

# 1. Pass-by-object-reference: mutate vs rebind
def mutate_list(xs: list[int]) -> None:
    xs.append(99)  # affects caller!

def rebind_list(xs: list[int]) -> None:
    xs = [0, 0]    # only rebinds local label — caller untouched!

# 2. Type hints are NOT enforced at runtime
def add(a: int, b: int) -> int:
    return a + b

if __name__ == "__main__":
    # Shallow vs deep copy proved via id()
    orig = [[1, 2], [3, 4]]
    shallow = orig.copy()
    deep = copy.deepcopy(orig)
    print("orig[0] is shallow[0]:", orig[0] is shallow[0], id(orig[0]), id(shallow[0]))
    print("orig[0] is deep[0]:   ", orig[0] is deep[0], id(orig[0]), id(deep[0]))

    # += mutates vs + rebinds on lists
    a = [1, 2]; b = a
    a += [3]
    print("After a += [3], b sees it:", b, "| same id:", a is b)
    a = a + [4]
    print("After a = a + [4], a rebound:", a, "| b stayed:", b, "| same id:", a is b)

    # Mutate vs rebind inside functions
    nums = [10]
    mutate_list(nums); rebind_list(nums)
    print("Caller nums after both:", nums)  # [10, 99]

    # Runtime non-enforcement of type hints + __annotations__
    print("add('2', '3') still runs! ->", add("2", "3"))  # "23"
    print("__annotations__:", add.__annotations__)`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python typing Module Docs', url: 'https://docs.python.org/3/library/typing.html' },
        ],
      }
    ),
  ],
};
