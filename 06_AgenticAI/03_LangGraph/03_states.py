"""LangGraph State Schemas: 4 Ways to Define Shared Graph State.

In LangGraph, `State` acts like a shared clipboard passed between every node.
Each node reads from this state and returns a dictionary of updated fields.
"""

from dataclasses import dataclass, field
from typing import TypedDict

from langgraph.graph import MessagesState
from pydantic import BaseModel, field_validator


# 1. TypedDict (Most Common & Lightweight)
# - Best for: Fast, simple workflows where static type hints are enough.
# - Note: No runtime validation; nodes access fields like state["topic"].
class State(TypedDict):
    topic: str
    summary: str
    score: int


# 2. Pydantic BaseModel (Strict Runtime Validation)
# - Best for: Production graphs where invalid types/values must fail fast.
# - Note: Nodes access fields as attributes (state.topic) and can use validators.
class PydanticState(BaseModel):
    topic: str
    score: int
    summary: str = ""

    @field_validator("score")
    @classmethod
    def score_positive(cls, v: int) -> int:
        if v < 0:
            raise ValueError("score must be positive")
        return v


# 3. Python @dataclass (Standard OOP with Default Factories)
# - Best for: Rarely used, helpful when you want mutable defaults (like lists)
#   without Pydantic overhead.
@dataclass
class DataclassState:
    topic: str = ""
    summary: str = ""
    messages: list = field(default_factory=list)


# 4. MessagesState (Built-in for Chatbots & Tool-Calling Agents)
# - Best for: Conversational agents that track chat history.
# - Note: `messages` is pre-configured with the `add_messages` reducer
#   (appends new messages instead of overwriting); just add your extra fields.
class AgentState(MessagesState):
    user_name: str
    language: str
