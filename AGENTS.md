# Antigravity Agent Guardrails & Guidelines

These workspace guardrails are automatically loaded by Antigravity and must be strictly followed when generating, modifying, or refactoring code and documentation in this repository.

---

## 🎯 1. Pedagogical & Teaching Guardrails

When authoring educational notes and tutorials (in `.ipynb` or `.md` files):

1. **Relatable Everyday Analogy First**:
   * Always open any technical concept with an intuitive, non-intimidating real-world analogy before introducing code or technical terms.
   * *Examples*:
     * **Sync vs. Async**: Making Breakfast (Boiling Water & Toasting Bread).
     * **Pydantic Data Validation**: Airport Passport Control (validating & stamping data before allowing entry).
     * **RAG vs. Fine-Tuning**: Open-Book Exam vs. Attending Medical School.
     * **4 Pillars of AI Agents**: Human Knowledge Worker (Brain, Sticky Notes/Filing Cabinets, Hands/Tools, Senses).

2. **Consistent Reusable Scenarios**:
   * Reuse familiar domains across lessons (e.g., the *Patient Healthcare System* for Pydantic, *Travel/Hotel Booking* for Agent workflows) so learners do not have to mentally context-switch across domains.

3. **Visual ASCII Flowcharts & Comparison Tables**:
   * Include structured text/ASCII diagrams to illustrate workflows, loops, and architecture.
   * Use clean Markdown tables to contrast alternatives side-by-side (e.g., *Sync vs. Async*, *RAG vs. Fine-Tuning*).

---

## 💻 2. Python & Notebook Coding Guardrails

### Rule A: Methods & Objects Pattern (Strictly Enforced)
* **Never** write loose scripts that manipulate raw dictionaries or print unverified variables inline.
* **Always** encapsulate data into a typed object (e.g., Pydantic `BaseModel`).
* **Always** pass that validated object into a designated function or method.

```python
# ❌ PROHIBITED (Loose script, raw dictionary, direct inline printing):
data = {"name": "Alex", "age": 25}
print(data["name"])

# ✅ REQUIRED (Object instantiated, passed into a method):
class User(BaseModel):
    name: str
    age: int

def register_user(user: User):
    print(f"Registered: {user.name}, Age: {user.age}")

user_obj = User(name="Alex", age=25)
register_user(user_obj)
```

---

### Rule B: Clean Code Cells (Zero Inline Clutter)
* **Cell Length**: Keep individual code cells between **5 to 15 lines** of clean, readable Python.
* **No Banner Dividers**: Never use noisy separator banners (`# =================...`) inside code cells.
* **No Paragraph Comments**: Avoid cluttering code cells with long explanatory comments.
* **Markdown-First**: All step-by-step instructions, explanations, and warnings belong in the **Markdown cells directly above the code**.

---

### Rule C: Asynchronous Standards
* **No Blocking Calls**: Never use `time.sleep()` or synchronous I/O inside coroutines. Always use `await asyncio.sleep()`.
* **Concurrency**: Use `asyncio.gather()` for parallel execution and `asyncio.as_completed()` for streaming outputs.
* **Notebook Compatibility**: Support top-level `await` for Jupyter environments, and document `asyncio.run()` for standalone scripts.

---

## ⚙️ 3. Environment & Execution Standards

* **Python Interpreter**: Python 3.11 virtual environment located at `./venv/bin/python`.
* **Jupyter Notebook Kernel**: `Python 3.11 (venv)` (`python311`).
* **Dependencies**:
  * Data Validation: `pydantic` (v2), `email-validator`
  * Concurrency: `asyncio`
  * Data Science & ML: `pandas`, `numpy`, `scikit-learn`, `matplotlib`, `seaborn`, `scipy`
