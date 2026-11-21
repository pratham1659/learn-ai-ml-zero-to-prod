# Agent Guidelines & Context

This file defines the standards, design patterns, and pedagogical rules for generating notes and code across this repository.

---

## 🎯 1. Pedagogical Framework (Teaching Style)

Every new topic and note file must follow this 4-step progression:

1. **Relatable Real-World Analogy First**:
   - Always open with an everyday concept before introducing technical terms.
   - *Examples*:
     - *Sync vs. Async*: Making Breakfast (Boiling Water & Toasting Bread).
     - *Pydantic*: Airport Passport Control (validating & stamping data at the border).
     - *RAG vs. Fine-Tuning*: Open-Book Exam vs. Medical School.
     - *Agent Pillars*: Human Worker (Brain, Sticky Note/Filing Cabinet, Tools/Hands, Senses).

2. **Consistent Reusable Scenarios**:
   - Reuse familiar domains throughout a module so learners focus on concepts rather than learning new domain logic.
   - *Examples*: Patient Healthcare System (`PatientData`), Travel & Hotel Booking.

3. **ASCII Flowcharts & Visual Architecture**:
   - Use clear text/ASCII diagrams to illustrate workflows, loops, and data pipelines.

4. **Side-by-Side Comparison Tables**:
   - Clearly contrast alternatives (e.g., *Sync vs. Async*, *Subroutine vs. Coroutine*, *RAG vs. Fine-Tuning*, *Pydantic v1 vs. v2*).

---

## 💻 2. Code Style & Structure Rules

### Rule A: Methods & Objects Pattern (Strictly Enforced)
* **Never** write loose scripts that manipulate raw dictionaries or print unverified variables inline.
* **Always** encapsulate data into a typed object (e.g., Pydantic `BaseModel`).
* **Always** pass that validated object into a designated function or method.

```python
# ❌ INCORRECT (Loose script, raw dictionary, direct inline printing):
data = {"name": "Alex", "age": 25}
print(data["name"])

# ✅ CORRECT (Object instantiated, passed into a method):
class User(BaseModel):
    name: str
    age: int

def register_user(user: User):
    print(f"Registered: {user.name}, Age: {user.age}")

user_obj = User(name="Alex", age=25)
register_user(user_obj)
```

---

### Rule B: Clean Code (Zero Inline Clutter)
* **Short & Crisp**: Keep individual code cells between **5 to 15 lines**.
* **Zero Banner Comments**: Never use loud banner dividers (`# =================...`) inside code cells.
* **No Inline Explanations**: Do not litter code cells with line-by-line comment paragraphs.
* **Markdown-First**: All step-by-step instructions, warnings, and conceptual breakdowns belong in the **Markdown cells directly above the code**.

---

### Rule C: Asynchronous Standards
* Avoid blocking calls (like `time.sleep()` or `requests.get()`) inside coroutines. Always use `await asyncio.sleep()` or async HTTP clients.
* Demonstrate concurrency using `asyncio.gather()` for parallel execution and `asyncio.as_completed()` for streaming results as they finish.
* In Jupyter notebooks, use top-level `await`. For standalone scripts, document `asyncio.run()`.

---

## ⚙️ 3. Environment & Technical Stack

* **Python Version**: Python 3.11 (`./venv/bin/python`).
* **Jupyter Kernel**: `Python 3.11 (venv)` (`python311`).
* **Core Libraries**:
  * Data Validation: `pydantic` (v2), `email-validator`
  * Concurrency: `asyncio`
  * Machine Learning & Data: `scikit-learn`, `pandas`, `numpy`, `matplotlib`, `seaborn`
