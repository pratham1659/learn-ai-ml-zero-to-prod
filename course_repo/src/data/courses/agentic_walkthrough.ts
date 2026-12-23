import type { Module } from '../../types/course';

export const agentPracticalWalkthroughModule: Module = {
  id: 'agent-practical-walkthrough',
  order: 12,
  title: 'AI Agents & Tools Walkthrough',
  shortTitle: 'Agent Walkthrough',
  description: 'Understand AI agents through trip planning, inspect how tool calls work safely in Python, and see where LangChain, LangGraph, and MCP fit together.',
  tone: 'sky',
  lessons: [
    {
      id: 'agent-trip-tools-mcp',
      moduleId: 'agent-practical-walkthrough',
      order: 1,
      title: "What is an AI agent?",
      shortTitle: 'Agents, Tools & MCP',
      duration: '4 min read',
      tagline: "Planning a trip, safe Python tool execution, and where LangChain, LangGraph, and MCP fit.",
      analogy: { title: 'Agent Walkthrough', body: "Planning a trip, safe Python tool execution, and where LangChain, LangGraph, and MCP fit." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: 'Review check for Agents, Tools & MCP', options: ['Read complete'], correctIndex: 0, explanation: "Planning a trip, safe Python tool execution, and where LangChain, LangGraph, and MCP fit." },
      blogDoc: {
        sectionLabel: 'Agent Walkthrough',
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'An AI agent uses an LLM as a decision-maker inside a loop: given a goal, it picks a tool, reads the real result, and decides whether to take another step or return the final answer.',
          'Think of an engineer debugging an incident rather than answering from memory. Instead of guessing whether a service is up or a seat is available, they call a lookup tool, inspect what came back, and adapt their next move based on evidence.',
          'Because agents take actions dynamically, every production agent needs input validation, permission checks before write actions, and a strict maximum step limit so it never loops forever.',
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "Goal",
      "Choose tool",
      "Read result",
      "Decide next step"
    ],
    "details": [
      "The user gives a goal: “Find a train before noon with an available seat.”",
      "The model proposes a tool call with structured arguments (e.g. search_trains(before=\"12:00\")).",
      "Your application validates the arguments, runs the Python function safely, and returns real data.",
      "The model inspects the result — either calling another tool (check_seats) or replying to the user."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Planning a trip"
  },
  {
    "type": "p",
    "text": "Prompt — Find a train before noon with an available seat."
  },
  {
    "type": "p",
    "text": "Output — The agent searches departures, checks seats and suggests the 10 AM train if a seat is available. Booking needs a separate decision."
  },
  {
    "type": "h2",
    "text": "9.2 How does a model use a tool?",
    "id": "p9-s2"
  },
  {
    "type": "p",
    "text": "You ask “What date is 14 days after 10 June 2026?” The model never actually executes Python itself — it proposes a structured function call, your code validates and executes it, and the result is sent back so the model can phrase the final reply."
  },
  {
    "type": "table",
    "headers": [
      "Pattern",
      "Who chooses the next step?",
      "Best for"
    ],
    "rows": [
      [
        "Fixed workflow",
        "Your Python code (predictable order)",
        "Same steps every time (fetch → extract → save)"
      ],
      [
        "AI Agent",
        "The LLM based on live observations",
        "Branching tasks where step 2 depends on step 1"
      ]
    ]
  },
  {
    "type": "h3",
    "text": "9.3 Where do LangChain, LangGraph and MCP fit?"
  },
  {
    "type": "list",
    "variant": "cards",
    "items": [
      "LangChain — Connects model calls, prompts, retrievers, and tool schemas with clean building blocks.",
      "LangGraph — Orchestrates branching loops, retries, saved state, and human-in-the-loop checkpoints.",
      "MCP (Model Context Protocol) — Standardizes how external tools and data sources plug into any compatible AI app."
    ]
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p9-s3"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "Read → “Is book B7 available?” needs a current catalogue lookup. A policy document cannot tell you who borrowed it today.",
      "Calculate → For a loan starting 10 June and lasting 14 days, a date function gives 24 June under an elapsed-day rule.",
      "Act → “Reserve it” changes a record. Show the book and member, confirm intent and check permissions before the application commits the change."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p9-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "What is a tool call?",
    "blocks": [
      {
        "type": "p",
        "text": "A model requests a function with specific inputs, such as a date and route. The application checks the request and runs the function if permitted."
      }
    ]
  },
  {
    "type": "details",
    "summary": "When is a fixed workflow simpler?",
    "blocks": [
      {
        "type": "p",
        "text": "When every request follows the same steps. For example, always fetch a receipt, extract its total and display it. There is little benefit in asking a model to plan the sequence."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Change the start to 2026-12-25. What does the model need to know to calculate the date reliably?",
    "blocks": [
      {
        "type": "p",
        "text": "The tool returns 2027-01-08. The application must establish the policy first, including whether holidays or the first day count."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p9-s5"
  },
  {
    "type": "details",
    "summary": "Quick check: Which question needs a live tool call instead of RAG policy docs? (How do I renew?, What does renewal mean?, or Is B7 available right now?)",
    "blocks": [
      {
        "type": "p",
        "text": "“Is B7 available right now?” — live availability changes moment to moment and lives inside a database/API, not inside a static handbook."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p9-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "A tool is a function an application makes available. A model can propose a tool name and arguments. Your code decides whether to run it, supplies the result back to the model and controls when to stop."
      },
      {
        "type": "p",
        "text": "A workflow has a planned sequence of steps. An agent lets the model choose a next step using observations. Use a fixed flow when the steps are predictable. Limit an agent’s steps and give it a clear stopping rule."
      },
      {
        "type": "p",
        "text": "LangChain can help connect models, retrievers and tools. LangGraph can represent branching steps and state. Model Context Protocol (MCP) provides a common way for applications to connect to external tools and resources. Learn the plain function calls first."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "from datetime import date, timedelta\ndef due_date(start, days):\n    if type(days) is not int or not 1 <= days <= 60:\n        raise ValueError(\"Days must be 1 to 60\")\n    return str(date.fromisoformat(start) + timedelta(days=days))\n\ntools = {\"due_date\": due_date}\nproposal = {\"name\":\"due_date\",\"args\":{\"start\":\"2026-06-10\",\"days\":14}}\nif proposal[\"name\"] in tools:\n    print(tools[proposal[\"name\"]](**proposal[\"args\"]))"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "2026-06-24"
          }
        ]
      },
      {
        "type": "details",
        "summary": "Quick recap — Change the start to 2026-12-25. What does the model need to know to calculate the date reliably?",
        "blocks": [
          {
            "type": "p",
            "text": "The tool returns 2027-01-08. The application must establish the policy first, including whether holidays or the first day count."
          }
        ]
      }
    ]
  }
],
      },
    },
  ],
};
