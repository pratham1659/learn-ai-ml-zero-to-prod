# Travel Booking Agentic AI Architecture (Varkala Stay + HITL)

---

## 1. Everyday Analogy: Travel Concierge + Card Approval

* **The Agent (Concierge)**: Searches stays in **Varkala**, checks prices/ratings, and prepares a booking draft.
* **HITL (Human-in-the-Loop)**: Just like a **bank OTP before payment**, the graph **pauses** at checkout (`interrupt()`) and waits for you to **approve**, **reject**, or **adjust** the stay before confirming.

---

## 2. End-to-End Architecture Diagram

```text
User: "Book a cliff-view stay in Varkala for 2 nights"
                         │
                         ▼
                 ┌───────────────┐
                 │  Parse Trip   │  (Extract city="Varkala", nights=2)
                 └───────┬───────┘
                         │
                         ▼
                 ┌───────────────┐
                 │ Search Stays  │  (Calls stay search tool / API)
                 └───────┬───────┘
                         │
                         ▼
                 ┌───────────────┐
                 │ Shortlist Top │  (Picks best match + total price)
                 └───────┬───────┘
                         │
                         ▼
         ╔═══════════════════════════════╗
         ║  HITL Gate: interrupt()       ║  <── Graph PAUSES (saved in MemorySaver)
         ║  "Approve Varkala stay ₹8k?"  ║
         ╚═══════════════╤═══════════════╝
                         │
              Command(resume=decision)
                         │
            ┌────────────┴────────────┐
            ▼ (approved)              ▼ (rejected / change budget)
   ┌─────────────────┐       ┌─────────────────┐
   │ Confirm Booking │       │  Revise Search  │───┐
   └────────┬────────┘       └─────────────────┘   │
            │                                      │
            ▼                                      │
           END               (Loops back to Search)┘
```

### Visual Graph (Mermaid)

```mermaid
flowchart TD
    A(["START: Book stay in Varkala"]) --> B["parse_trip_request"]
    B --> C["search_stays (ToolNode)"]
    C --> D["shortlist_stay"]
    D --> E{"human_approval\n[interrupt() + MemorySaver]"}
    E -- "approved" --> F["confirm_booking"]
    E -- "revise" --> C
    F --> G(["END: Booking Confirmed"])
```

---

## 3. Core Components (State & HITL)

| Component | Role in Varkala Booking Flow |
| :--- | :--- |
| **`BookingState` (`BaseModel`)** | Holds `destination`, `nights`, `selected_stay`, `price_inr`, `approved`, `status`. |
| **`MemorySaver`** | Saves graph state per `thread_id` so the booking can pause and resume later. |
| **`interrupt(payload)`** | Freezes execution before payment and surfaces the Varkala stay details to the user. |
| **`Command(resume=...)`** | Resumes the paused graph with the user's decision (`True` / `False` / feedback). |

---

## 4. Minimal LangGraph HITL Pattern

```python
from pydantic import BaseModel
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import MemorySaver
from langgraph.types import interrupt, Command

class BookingState(BaseModel):
    destination: str = "Varkala"
    nights: int = 2
    selected_stay: str = ""
    price_inr: int = 0
    approved: bool = False
    status: str = "pending"

def shortlist_stay(state: BookingState) -> dict:
    return {"selected_stay": "Varkala Cliff Resort", "price_inr": 8000}

def human_approval(state: BookingState) -> dict:
    decision = interrupt({
        "question": f"Confirm {state.selected_stay} in {state.destination} for ₹{state.price_inr}?",
    })
    return {"approved": bool(decision)}

def route_after_approval(state: BookingState) -> str:
    return "confirm_booking" if state.approved else END

def confirm_booking(state: BookingState) -> dict:
    return {"status": f"Confirmed: {state.selected_stay} ({state.destination})"}

builder = StateGraph(BookingState)
builder.add_node("shortlist_stay", shortlist_stay)
builder.add_node("human_approval", human_approval)
builder.add_node("confirm_booking", confirm_booking)

builder.add_edge(START, "shortlist_stay")
builder.add_edge("shortlist_stay", "human_approval")
builder.add_conditional_edges("human_approval", route_after_approval)
builder.add_edge("confirm_booking", END)

booking_graph = builder.compile(checkpointer=MemorySaver())
```

### Pause & Resume Execution

```python
config = {"configurable": {"thread_id": "varkala-trip-01"}}

# 1. Runs until interrupt() and pauses
paused = booking_graph.invoke(BookingState(destination="Varkala", nights=2), config)

# 2. User approves -> resumes from checkpoint and confirms booking
final_state = booking_graph.invoke(Command(resume=True), config)
print(final_state["status"])
```
