# Antigravity Workspace Guardrails

# Antigravity Agent Guardrails & Guidelines

These workspace guardrails are automatically loaded by Antigravity and must be strictly followed when generating, modifying, or refactoring code and documentation in this repository.

---

## 🎯 1. Pedagogical & Teaching Guardrails

When authoring educational notes and tutorials (in `.ipynb` or `.md` files), follow this 4-step progression:

1. **Relatable Everyday Analogy First**:
   * Always open any technical concept with an intuitive, non-intimidating real-world analogy before introducing code or technical terms.
   * *Examples*:
     * **Sync vs. Async**: Making Breakfast (Boiling Water & Toasting Bread).
     * **Pydantic Data Validation**: Airport Passport Control (validating & stamping data before allowing entry).
     * **RAG vs. Fine-Tuning**: Open-Book Exam vs. Attending Medical School.
     * **4 Pillars of AI Agents**: Human Knowledge Worker (Brain, Sticky Notes/Filing Cabinets, Hands/Tools, Senses).

2. **Consistent Reusable Scenarios (Strictly Technical & Software Engineering Domains)**:
   * **MANDATORY RULE**: Use **ONLY technical, developer-centric, software engineering, and DevOps domains** (e.g., Cloud Architecture, Microservices, CI/CD Pipelines, SRE Incident Response, Database Optimization, API Gateways, Distributed Systems, Git workflows).
   * **PROHIBITED**: Never use medical, clinical, or healthcare examples.
   * *Canonical Technical Domains*:
     * *DevOps SRE & Incident Response* (`ServiceIncident`, `IncidentSeverity`) for data modeling & triage.
     * *Cloud Architecture & Distributed Caching* (`CacheStrategy`, `DatabaseCluster`) for system workflows.
     * *API Gateway & Authentication* (`ApiToken`, `RouteConfig`) for validation & routing.

3. **Simplicity First (Small, Clean & Easy-to-Understand Examples Only)**:
   * **MANDATORY RULE**: Always keep examples **small, minimal, and immediately intuitive** (e.g., Python `list` vs. `tuple`, simple Git commit/push commands, standard HTTP status codes like `404`, short 2-line code reviews).
   * **PROHIBITED**: Never write over-engineered, convoluted enterprise scenarios, giant multi-field JSON payloads, or verbose configurations that overwhelm the learner.
   * **Cognitive Load Standard**: A learner must be able to read and understand the example in **under 30 seconds**. The code should isolate and highlight the single concept being taught without distracting domain complexity.

4. **Visual ASCII Flowcharts & Visual Architecture**:
   * Include structured text/ASCII diagrams to illustrate workflows, decision trees, agent loops, and data pipelines.

5. **Side-by-Side Comparison Tables**:
   * Use clean Markdown tables to contrast alternatives clearly side-by-side (e.g., *Sync vs. Async*, *Subroutine vs. Coroutine*, *RAG vs. Fine-Tuning*, *Pydantic v1 vs. v2*).

6. **Minimalistic Instructions (Short, Punchy & Direct)**:
   * **MANDATORY RULE**: Keep all markdown instructions, explanations, and notes **minimalistic, concise, and straight to the point**.
   * **PROHIBITED**: Never write long essays, verbose paragraphs, or walls of text.
   * **Format Standard**: Limit explanations to **1 to 3 short sentences or crisp bullet points** highlighting *What it is*, *When to use it*, and *Key syntax*.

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
* **No Blocking Calls**: Never use `time.sleep()`, synchronous I/O, or blocking HTTP requests (e.g., `requests.get()`) inside coroutines. Always use `await asyncio.sleep()` or async HTTP clients.
* **Concurrency**: Use `asyncio.gather()` for parallel execution and `asyncio.as_completed()` for streaming outputs as they complete.
* **Notebook Compatibility**: Support top-level `await` for Jupyter environments, and document `asyncio.run()` for standalone scripts.

---

### Rule D: Enhance In-Place Without Replacing User Concepts (Strictly Enforced)
* **Core Philosophy**: When asked to "enhance notes", "add instructions", or "improve a notebook/script", **NEVER wipe out, discard, or replace the user's existing concepts, exercises, variables, or examples** with completely different scenarios.
* **What "Enhance" Means**:
  1. **Preserve User Code & Intent**: Keep the user's existing logic, topics, and code flow intact (e.g., if the user is demonstrating a prompt template with `topic` or a `Joke(setup, punchline)` parser, preserve that exact exercise).
  2. **Add Pedagogical Value**: Add rich Markdown cells above and around the code (intuitive real-world analogies, step-by-step technical explanations, ASCII diagrams, comparison tables, warning callouts).
  3. **Fix Incompatibilities Minimally**: Update deprecated imports (e.g. `langchain_core.pydantic_v1` -> `pydantic`, legacy parsers -> `langchain_core.output_parsers`), fix syntax errors, and route to the active provider (e.g. Groq) without altering the pedagogical goal of the user's code.
  4. **Never Overwrite User Learning Milestones**: Respect the learner's curriculum path. Do not arbitrarily substitute the user's code with foreign alternatives.

---

## ⚙️ 3. Environment & Execution Standards

* **Python Interpreter**: Python 3.11 virtual environment located at `./venv/bin/python`.
* **Jupyter Notebook Kernel**: `Python 3.11 (venv)` (`python311`).
* **Dependencies**:
  * **Data Validation**: `pydantic` (v2), `email-validator`
  * **Concurrency**: `asyncio`
  * **Data Science & ML**: `pandas`, `numpy`, `scikit-learn`, `matplotlib`, `seaborn`, `scipy`
  * **Agentic AI & LLMs**: `langchain`, `langchain-community`, `langchain-openai`, `langgraph`, `langserve`
