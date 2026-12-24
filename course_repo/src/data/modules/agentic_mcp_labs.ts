import type { BlogLessonData } from '../../types/blog';
import type { Lesson, Module } from '../../types/course';

const EMPTY_CODE = { filename: 'mcp_lab.py', snippet: '' };

function makeMcpLab(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'agent-mcp-labs',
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
    code: blogDoc.code ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const agentMcpLabsModule: Module = {
  id: 'agent-mcp-labs',
  order: 12,
  title: 'Agentic AI & MCP Labs',
  shortTitle: 'Agentic & MCP Labs',
  description:
    'Hands-on 12-lab guide from a question to an action: tool calls, policy routing, ReAct budgets, memory scopes, supervisors, real local FastMCP server + stdio client, guardrails, and LangGraph + MCP integration.',
  tone: 'accent',
  lessons: [
    makeMcpLab(
      'agent-mcp-01-agentic',
      1,
      'What makes an application agentic?',
      'Lab 01 · Agentic Systems',
      'Compare chat, fixed workflows, and observation-driven agents — and inspect the fictional B7/B8/B9 loan dataset.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'An AI agent is a system that uses a model to choose actions toward a goal, observes what happened and decides whether to continue, ask for help or stop.',
        leadParagraphs: [
          'A reader asks “Can I renew B7? If yes, what would my new due date be?” Earlier you learned to find a written policy and route requests through a graph. Now the next action depends on the information collected so far. If B7 is reserved, calculating another due date would mislead the reader.',
        ],
        callout: {
          kind: 'note',
          title: 'Setup · Python 3.11 or 3.12 (From a question to an action)',
          body: 'Run once in a local Jupyter kernel, then restart it: %pip install mcp==1.29.0 langgraph==1.3.6 langchain-core==1.9.6. Labs 1–7 use standard Python. Labs 8–12 run a real MCP server and client on your machine. All decisions are rule-based and all approvals are simulations — no API key required.',
        },
        richBlocks: [
          { type: 'h2', text: 'Three ways to solve the same request', id: 'mcp01-three-ways' },
          {
            type: 'p',
            text: 'A chatbot can explain the general renewal rule. A fixed workflow can always fetch a loan, check eligibility and calculate a date if eligible. An agent can select from available operations, including asking which book the reader means. The best design depends on how predictable the request is.',
          },
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Reader asks about renewal',
              note: 'Pick the simplest pattern that solves the request reliably.',
              highlight: true,
              children: [
                { title: 'Chat', note: 'Explain a general policy' },
                { title: 'Workflow', note: 'Follow predefined conditions' },
                { title: 'Agent', note: 'Choose the next operation using observations' },
              ],
            },
          },
          {
            type: 'p',
            text: 'For learning, we will use a transparent Python controller in place of a model’s action selection. It lets you predict every step and reproduce errors. The MCP client and server later in this module are real. No model weights or paid service are required.',
          },
          {
            type: 'p',
            text: 'Our fictional handbook uses the same renewal rule from the LangGraph Handbook Labs. We add a separate example policy that an approved renewal extends the existing due date by 14 calendar days. Nothing modifies an actual borrowing record.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp01-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Does every application with an LLM count as an agent?',
            blocks: [
              {
                type: 'p',
                text: 'No. A single summarisation call has no opportunity to choose the next action. An agentic loop can inspect results, choose another tool or finish. A fixed workflow can also branch, but its designer specifies the decision rules.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Compare the three loan records below. Decide who qualifies before reading Lab 02.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab01_loans.py',
                code: `from datetime import date, timedelta
from copy import deepcopy
policy = 'You can renew a book once unless another reader has reserved it.'
loans = {
    "B7": {"due":"2026-06-10", "reserved":False, "renewals":0},
    "B8": {"due":"2026-06-12", "reserved":True, "renewals":0},
    "B9": {"due":"2026-06-15", "reserved":False, "renewals":1}
}
print(policy)
for key,record in loans.items():
    print(key,record)`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `You can renew a book once unless another reader has reserved it.
B7 {'due': '2026-06-10', 'reserved': False, 'renewals': 0}
B8 {'due': '2026-06-12', 'reserved': True, 'renewals': 0}
B9 {'due': '2026-06-15', 'reserved': False, 'renewals': 1}`,
                  },
                ],
              },
            ],
          },
        ],
        crossLink: {
          label: 'GenAI vs Agentic AI',
          description: 'Review how agent loops compare against single-shot LLM calls.',
          lessonId: 'm1-l1-genai-vs-agentic',
        },
      }
    ),
    makeMcpLab(
      'agent-mcp-02-tool-call',
      2,
      'What does a tool call look like?',
      'Lab 02 · Tool Calls',
      'Separate proposing a structured tool call from validating arguments and executing the function on the host.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A tool is an operation exposed to an application through a name, description and input contract. A tool call is a request to run that operation with specific arguments.',
        leadParagraphs: [
          'Imagine a restaurant order. The menu lists available operations. The order slip gives the chosen item and quantity. The kitchen checks the order before doing anything. Similarly, a model can propose lookup with book_id B7, but the application is responsible for actually executing it.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Goal', 'Proposed call', 'Validate', 'Run function', 'Observation'],
            details: [
              'Start from the user’s goal (e.g. check renewal eligibility for B7).',
              'Propose {"name": "lookup", "arguments": {"book_id": "B7"}}.',
              'Verify operation is allowed and argument types match the contract.',
              'Execute the Python function on the host.',
              'Return structured facts (due, reserved, renewals) — not raw prose.',
            ],
          },
          {
            type: 'p',
            text: 'The schema describes which fields are allowed. The function checks the actual data. A validly formatted ID can still refer to a missing record. Distinguish a missing book from a failure of the catalogue service. An unavailable result is never proof of eligibility.',
          },
          { type: 'h2', text: 'Read the response', id: 'mcp02-response' },
          {
            type: 'p',
            text: 'For B7 the lookup returns a due date, a reservation flag and the number of prior renewals. These are structured facts. No user-facing explanation has been written yet. Keeping them structured lets later steps calculate dates without parsing prose.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp02-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What is the difference between function calling and executing a function?',
            blocks: [
              {
                type: 'p',
                text: 'Function calling often refers to a model proposing a structured operation. Execution happens when the host validates that proposal and dispatches it to code or a service. A proposed action can be rejected.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Compare a valid ID, an unknown ID and an unknown operation.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab02_dispatch.py',
                code: `import json

def lookup(book_id):
    if not isinstance(book_id,str):
        raise TypeError("Expected a string")
    return deepcopy(loans.get(book_id, {"error":"Unknown book"}))

def extend(due):
    return (date.fromisoformat(due)+timedelta(days=14)).isoformat()

tools = {"lookup":lookup, "extend":extend}
def dispatch(call):
    if call["name"] not in tools:
        return {"error":"Operation unavailable"}
    return tools[call["name"]](**call["arguments"])

request = {"name":"lookup","arguments":{"book_id":"B7"}}
print(json.dumps(request))
print(dispatch(request))
print(lookup("B0"))
print(dispatch({"name":"change_record","arguments":{}}))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `{"name": "lookup", "arguments": {"book_id": "B7"}}
{'due': '2026-06-10', 'reserved': False, 'renewals': 0}
{'error': 'Unknown book'}
{'error': 'Operation unavailable'}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeMcpLab(
      'agent-mcp-03-decide',
      3,
      'How does an agent decide what to do next?',
      'Lab 03 · Decisions & Policies',
      'Encode state-driven planning vs replanning and keep binding business rules deterministically in code.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A policy is a rule or learned strategy for choosing the next action from the current state. State is the information available at that moment.',
        leadParagraphs: [
          'Consider the B7 question. We know the book ID and the general rule. We still need its reservation status. We select lookup. Only after receiving a record can we decide whether a calculation is useful. This is an example of a dependency between tasks.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Planning versus replanning', id: 'mcp03-replan' },
          {
            type: 'p',
            text: 'A first plan might list lookup, eligibility check and date calculation. B8 changes the plan. Its reservation blocks renewal, so the date calculation should be skipped. If the user never supplied an ID, ask for it before any tool call.',
          },
          {
            type: 'p',
            text: 'The next function returns a small decision record with exactly one of two meanings. A name and arguments request a tool. A final field ends the task. In a model-backed application a model could propose the next call, while eligibility and allowed operations remain enforced in code.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp03-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why put important business rules in code?',
            blocks: [
              {
                type: 'p',
                text: 'An explicit rule is easy to inspect and enforce consistently. A generated explanation may vary between runs. For example, a reserved book must remain ineligible even if a user asks the model to ignore the rule.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Run the same decision function before and after a lookup. What changes for B8?',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab03_decide.py',
                code: `def decide(state):
    key = state.get("book_id")
    if not key:
        return {"final":"Which book?"}
    if "record" not in state:
        return {"name":"lookup","arguments":{"book_id":key}}
    record = state["record"]
    if "error" in record:
        return {"final":record["error"]}
    if record["reserved"]:
        return {"final":"Blocked: reserved"}
    if record["renewals"] >= 1:
        return {"final":"Blocked: renewal already used"}
    if "new_due" not in state:
        return {"name":"extend","arguments":{"due":record["due"]}}
    return {"final":"Eligible. Proposed date: "+state["new_due"]}

for key in ["B7","B8"]:
    print(decide({"book_id":key}))
    print(decide({"book_id":key,"record":lookup(key)}))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `{'name': 'lookup', 'arguments': {'book_id': 'B7'}}
{'name': 'extend', 'arguments': {'due': '2026-06-10'}}
{'name': 'lookup', 'arguments': {'book_id': 'B8'}}
{'final': 'Blocked: reserved'}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeMcpLab(
      'agent-mcp-04-react-loop',
      4,
      'What is a ReAct-style loop?',
      'Lab 04 · ReAct & Budgets',
      'Loop between deciding, acting, and observing — bounded by an explicit tool-call budget.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'ReAct combines reasoning about what is needed with actions and observations. After each action, new evidence can change the next decision.',
        leadParagraphs: [
          'In this teaching version, the controller in Lab 03 chooses each step. The trace shows only observable actions and results. It lets us check whether the assistant actually looked up the book and which data it used.',
        ],
        widget: 'react-budget-sim',
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Inspect state → select next action',
              note: 'Returning the final decision after the last permitted observation costs zero extra tool calls.',
              highlight: true,
              children: [
                { title: 'Enough evidence', note: 'Return the decision' },
                { title: 'Tool needed and budget available', note: 'Call → observe → return to selection' },
                { title: 'No budget or missing input', note: 'Stop or ask the reader' },
              ],
            },
          },
          {
            type: 'p',
            text: 'A tool budget is the maximum number of calls allowed for one request. With a budget of one, B7 can be inspected but its new date cannot be calculated. With the same budget B8 can be rejected because the lookup is sufficient. Returning the decision after the last permitted observation costs no extra tool call.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp04-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How would you detect an unproductive loop?',
            blocks: [
              {
                type: 'p',
                text: 'Watch for identical actions repeated without new information, enforce a call limit and set a time limit for external requests. If an essential lookup is missing, return an explicit incomplete result or escalate.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Change the budget from 2 to 1. Notice that a final decision is allowed after the last tool call.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab04_react_loop.py',
                code: `def run(key,budget=2):
    state = {"book_id":key}
    events = []
    while True:
        action = decide(state)
        if "final" in action:
            return action["final"],events
        if len(events) >= budget:
            return "Incomplete: budget reached",events
        result = dispatch(action)
        events.append((action["name"], result))
        state["record" if action["name"]=="lookup" else "new_due"] = result

for k in ["B7","B8","B9","B0",None]:
    print(k,run(k))
print("One call:",run("B7",1))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `B7 ('Eligible. Proposed date: 2026-06-24', [('lookup', {'due': '2026-06-10', 'reserved': False, 'renewals': 0}), ('extend', '2026-06-24')])
B8 ('Blocked: reserved', [('lookup', {'due': '2026-06-12', 'reserved': True, 'renewals': 0})])
B9 ('Blocked: renewal already used', [('lookup', {'due': '2026-06-15', 'reserved': False, 'renewals': 1})])
B0 ('Unknown book', [('lookup', {'error': 'Unknown book'})])
None ('Which book?', [])
One call: ('Incomplete: budget reached', [('lookup', {'due': '2026-06-10', 'reserved': False, 'renewals': 0})])`,
                  },
                ],
              },
            ],
          },
        ],
        crossLink: {
          label: 'Cyclic Loop Guards in LangGraph',
          description: 'See how max_iters guards stop runaway tool loops in production graphs.',
          lessonId: 'm5-l1-cyclic-guards',
        },
      }
    ),
    makeMcpLab(
      'agent-mcp-05-memory',
      5,
      'What should an agent remember?',
      'Lab 05 · Memory Scopes',
      'Separate thread state, user preferences, and live catalogue observations so stale facts never trigger wrong actions.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Short-term memory carries context through a conversation. Long-term memory persists selected information across conversations. Fresh tool results are observations about the outside world.',
        leadParagraphs: [
          'A user says “Check B7” and then asks “What about its due date?” The session can remember that its refers to B7. A preference such as “show dates as day month year” may be useful later. Reservation status can change quickly, so a saved copy may be stale.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Three storage choices', id: 'mcp05-scopes' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Thread state — Keep the current book ID scoped to (user, thread) for follow-up pronouns.',
              'Long-term preference — Store display preferences (e.g. %d %B %Y) only for the relevant user and duration needed.',
              'Live tool observation — Re-read reservation status from the catalogue before acting; never treat old snapshots as permanent truth.',
            ],
          },
          {
            type: 'p',
            text: 'The lab uses dictionaries to demonstrate separate scopes. Everything disappears on kernel restart. A persistent store would also need user isolation, a way to correct data and a retention policy.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp05-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Is a large context window equivalent to long-term memory?',
            blocks: [
              {
                type: 'p',
                text: 'No. The context window is the input the model can see during a request. Persistent memory must be stored elsewhere and selected for later use. A larger input does not automatically preserve earlier sessions.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Simulate a change without altering the original catalogue. Compare the saved observation with the newer one.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab05_memory_scopes.py',
                code: `sessions = {("reader1","threadA"):{"book_id":"B7"}}
preferences = {"reader1":{"format":"%d %B %Y"}}
snapshot = lookup("B7")
latest = {**snapshot,"reserved":True}
print("New thread:",sessions.get(("reader1","threadB"),{}))
print("Shared preference:",date.fromisoformat(snapshot["due"]).strftime(preferences["reader1"]["format"]))
for version in [snapshot,latest]:
    print(decide({"book_id":"B7","record":version}))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `New thread: {}
Shared preference: 10 June 2026
{'name': 'extend', 'arguments': {'due': '2026-06-10'}}
{'final': 'Blocked: reserved'}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeMcpLab(
      'agent-mcp-06-supervisors',
      6,
      'How do supervisors and specialist agents cooperate?',
      'Lab 06 · Supervisors',
      'Delegate independent tasks to focused specialist workers and combine outputs with clear source attribution.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A supervisor routes jobs to specialised workers and combines their results. In a multi-agent design, each worker may have its own tools, context and decision loop.',
        leadParagraphs: [
          'Suppose the user requests both opening hours and B7 eligibility. The two lookups are independent. One worker can read the handbook while another checks the loan. Calculating the new due date, however, depends on the loan status. Running everything at once would waste work for B8.',
        ],
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Supervisor · opening hours and B7',
              note: 'Justify multi-agent handoffs only when specialists need distinct tools, permissions, or loops.',
              highlight: true,
              children: [
                { title: 'Handbook worker', note: 'Page 4 → weekday opening hours' },
                { title: 'Loan worker', note: 'B7 lookup → check rule → date calculation' },
                { title: 'Combined reply', note: 'Present each fact with its origin' },
              ],
            },
          },
          {
            type: 'p',
            text: 'In this lab Python functions stand in for workers. Their small output contracts make it obvious which worker supplied which fact. A full multi-agent system is justified when specialists need different permissions, tools or distinct multi-step decisions. Each extra handoff can add delay and lose context.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp06-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — When would a single workflow be preferable?',
            blocks: [
              {
                type: 'p',
                text: 'When the steps and inputs are predictable, direct functions can be cheaper, faster and easier to debug. Adding multiple models solely to reproduce two lookups brings little benefit.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Remove one requested task and check which worker appears in the result. The demo dispatches sequentially.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab06_supervisor.py',
                code: `hours = 'The library opens at 9 am and closes at 6 pm on weekdays.'
def supervisor(tasks, key):
    workers = {"hours":lambda:hours, "loan":lambda:run(key)[0]}
    return {t:workers[t]() if t in workers else "Unsupported task" for t in tasks}

print(supervisor(["hours","loan"],"B7"))
print(supervisor(["loan"],"B8"))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `{'hours': 'The library opens at 9 am and closes at 6 pm on weekdays.', 'loan': 'Eligible. Proposed date: 2026-06-24'}
{'loan': 'Blocked: reserved'}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeMcpLab(
      'agent-mcp-07-where-mcp-fits',
      7,
      'Where does MCP fit?',
      'Lab 07 · MCP Architecture',
      'Standardize runtime discovery of tools, resources, and prompts over JSON-RPC using stdio or Streamable HTTP.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Model Context Protocol (MCP) is a standard way for an AI application to discover and use capabilities offered by external services.',
        leadParagraphs: [
          'In Lab 02, the Python dictionary knew the function names in advance. Now imagine several applications need to work with the same library service. An MCP server can publish its tool definitions and handle calls. A compatible client can discover the definitions at runtime.',
        ],
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Host · your notebook application',
              note: 'One host can manage multiple MCP clients; the model never speaks MCP directly.',
              highlight: true,
              children: [
                { title: 'Client A ↔ library server', note: 'Tool · lookup_loan → a loan record' },
                { title: 'Same library connection', note: 'Resource · handbook rule and prompt · explain_rule' },
                { title: 'Optional client B ↔ another server', note: 'A separate connection could provide a calendar' },
              ],
            },
          },
          {
            type: 'p',
            text: 'The host manages the user experience and permissions. A client maintains a connection to one server. The server exposes capabilities and interacts with the underlying data. A host can manage several clients. The model can propose an action without speaking MCP directly.',
          },
          { type: 'h2', text: 'Three capabilities', id: 'mcp07-caps' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Tool — Performs an operation such as lookup_loan.',
              'Resource — Provides readable content at a URI, such as handbook://library/renewal.',
              'Prompt — Provides a reusable message template, such as explain_rule.',
            ],
          },
          {
            type: 'p',
            text: 'For local use, standard input and output (stdio) carry messages between processes. Streamable HTTP supports networked communication. MCP uses JSON-RPC messages. The SDK handles message framing and protocol details. The code below shows a simplified request for inspection only.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp07-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How does MCP relate to LangGraph?',
            blocks: [
              {
                type: 'p',
                text: 'LangGraph decides when to run a step and what to do next. MCP connects that step to a server capability. Either can be used without the other.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Compare this protocol request with the plain Python dictionary from Lab 02. This snippet only prints data.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab07_jsonrpc_sample.py',
                code: `sample = {"jsonrpc":"2.0","id":1,"method":"tools/call",
          "params":{"name":"lookup_loan","arguments":{"book_id":"B7"}}}
print(json.dumps(sample,indent=2))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "lookup_loan",
    "arguments": {
      "book_id": "B7"
    }
  }
}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeMcpLab(
      'agent-mcp-08-build-server',
      8,
      'How do I build a local MCP server?',
      'Lab 08 · FastMCP Server',
      'Register a read-only tool, URI resource, and reusable prompt with FastMCP decorators over stdio transport.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A server registers capabilities and waits for a client to request them. FastMCP uses Python type annotations and docstrings to describe the interface.',
        leadParagraphs: [
          'We will expose one read-only loan lookup, one policy resource and one reusable prompt. The server lives in a separate Python process. It cannot automatically see the variables in Jupyter. The setup cell embeds a copy of our fictional records into a short program and writes it to a temporary directory.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Python functions', 'FastMCP decorators', 'Registered capabilities', 'stdio server'],
            details: [
              'Start with plain typed Python functions and clear docstrings.',
              'Decorate with @app.tool(), @app.resource(...), and @app.prompt().',
              'SDK derives JSON schemas and URIs automatically from signatures.',
              'Serve requests over stdin/stdout via app.run(transport="stdio").',
            ],
          },
          {
            type: 'p',
            text: 'The decorators tell the SDK what to publish. The input book_id is a string. The return value is a dictionary with the relevant loan facts. The server has no write operation. Approving a proposal in a later lesson does not alter any record.',
          },
          { type: 'h2', text: 'Before running the code', id: 'mcp08-before' },
          {
            type: 'p',
            text: 'Install the pinned SDK in the same kernel as the notebook. The client starts the server in Lab 09, so you do not need a second Terminal. With stdio, ordinary output from the server shares the protocol channel. Keep diagnostic messages on standard error. Print from the client when learning.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp08-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why use a separate process?',
            blocks: [
              {
                type: 'p',
                text: 'The service can have its own lifecycle and dependencies. Its public interface becomes explicit. A separate process alone does not establish authorisation or isolate all system resources.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Read the generated server before launching it. This lab writes only to a temporary folder and does not open a network port.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab08_library_server.py',
                code: `import tempfile, sys
from pathlib import Path
from importlib.metadata import version
print("MCP SDK",version("mcp"))
workspace = tempfile.TemporaryDirectory(prefix="phase20-")
server_path = Path(workspace.name)/"library_server.py"
program = """from mcp.server.fastmcp import FastMCP
app = FastMCP("Practice library")
""" + "records = "+repr(loans)+"\\nrule = "+repr(policy)+"\\n" + '''
@app.tool()
def lookup_loan(book_id: str) -> dict:
    """Return a fictional loan record by book ID."""
    return records.get(book_id, {"error":"Unknown book"})

@app.resource("handbook://library/renewal")
def renewal_policy() -> str:
    """Read the renewal policy."""
    return rule

@app.prompt()
def explain_rule(book_id: str) -> str:
    return "Explain whether "+book_id+" can be renewed using this rule: "+rule

if __name__ == "__main__":
    app.run(transport="stdio")
'''
compile(program,"library_server.py","exec")
server_path.write_text(program,encoding="utf-8")
print("Temporary program ready:",server_path.name)`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `MCP SDK 1.29.0
Temporary program ready: library_server.py`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeMcpLab(
      'agent-mcp-09-client-discover',
      9,
      'How does an MCP client discover and call tools?',
      'Lab 09 · MCP Client',
      'Open an async stdio ClientSession, discover tools/resources/prompts at runtime, read the rule, and call lookup_loan.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A client session establishes a connection, negotiates supported capabilities, and sends requests to a server. Discovery returns what the server offers, not permission to use everything it lists.',
        leadParagraphs: [
          'Start the server with the same Python interpreter as Jupyter so the SDK is available. The first async context manager opens the stdio connection. The second owns the session. await means the notebook can wait for the operation without blocking its event loop. Run these cells directly in Jupyter using top-level await.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Start process', 'Initialise session', 'List capabilities', 'Read or call', 'Close session'],
            details: [
              'Launch library_server.py using sys.executable over stdio.',
              'Perform MCP handshake via await client.initialize().',
              'Call list_tools(), list_resources(), and list_prompts().',
              'Read the policy URI, fetch prompt text, and invoke lookup_loan("B7").',
              'Context managers cleanly close pipes and terminate the child process.',
            ],
          },
          { type: 'h2', text: 'Inspect three different results', id: 'mcp09-results' },
          {
            type: 'p',
            text: 'list_tools returns the name, description and input schema. read_resource retrieves the written rule. get_prompt returns messages for a future model call. It does not run a model. call_tool sends arguments and returns the live result. Notice the difference between reading the general rule and checking a specific loan.',
          },
          {
            type: 'p',
            text: 'The context managers close the connection and child process at the end of the cell. If the temporary program disappears after a restart, rerun the notebook from the beginning. A Python script outside Jupyter would need an event-loop entry point.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp09-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Is the tool catalogue the same as an observation?',
            blocks: [
              {
                type: 'p',
                text: 'No. The catalogue describes what can be called. An observation is the result of a particular call. Reading a description does not establish whether B7 is reserved.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: This is a real client-server round trip. Inspect the required field and the returned record.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab09_mcp_client.py',
                code: `from contextlib import asynccontextmanager
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

@asynccontextmanager
async def connect():
    params = StdioServerParameters(command=sys.executable,args=[str(server_path)])
    async with stdio_client(params) as (reader,writer):
        async with ClientSession(reader,writer) as client:
            await client.initialize()
            yield client

def unpack(reply):
    if reply.isError:
        return {"error":"Tool rejected input"}
    return json.loads(reply.content[0].text)

async with connect() as client:
    catalogue = (await client.list_tools()).tools
    print([(t.name,t.inputSchema["required"]) for t in catalogue])
    print([str(r.uri) for r in (await client.list_resources()).resources])
    print([p.name for p in (await client.list_prompts()).prompts])
    rule = await client.read_resource("handbook://library/renewal")
    print(rule.contents[0].text)
    prompt = await client.get_prompt("explain_rule",arguments={"book_id":"B7"})
    print(prompt.messages[0].content.text)
    record = unpack(await client.call_tool("lookup_loan",{"book_id":"B7"}))
    print(record)
    assert record == loans["B7"]`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `[('lookup_loan', ['book_id'])]
['handbook://library/renewal']
['explain_rule']
You can renew a book once unless another reader has reserved it.
Explain whether B7 can be renewed using this rule: You can renew a book once unless another reader has reserved it.
{'due': '2026-06-10', 'reserved': False, 'renewals': 0}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeMcpLab(
      'agent-mcp-10-guardrails',
      10,
      'How do I handle failed tool calls?',
      'Lab 10 · Guardrails & Errors',
      'Wrap MCP calls with explicit allowlists, field checks, blank-ID guards, and safe error handling.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A guardrail is an application check that limits which operations may run or which outputs may be used. Validation should cover the requested action, its arguments and the returned data.',
        leadParagraphs: [
          'A request with no book_id fails the input contract. A request for B0 has the correct shape but no matching book. An unrecognised operation should be denied before reaching the server. A timeout means the result is unavailable. These conditions should lead to different recovery steps.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Make the next action explicit', id: 'mcp10-recovery' },
          {
            type: 'p',
            text: 'For missing input, ask for the book ID. For an unknown book, ask the reader to check the ID. For a disconnected service, show that the status could not be verified. Retry temporary failures only within a small budget. Never infer a successful write from a timeout.',
          },
          {
            type: 'p',
            text: 'The exercise checks one named operation and rejects extra fields. A deployed library also needs an authenticated reader, server-side permission checks and a binding between that reader and the loan. Treat tool output as data. A returned paragraph cannot grant new privileges.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp10-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why validate arguments if the tool publishes a schema?',
            blocks: [
              {
                type: 'p',
                text: 'A schema describes the input shape. The application must still decide whether the user can perform the operation on that specific record. A valid ID could belong to a different reader.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: The first request deliberately omits a required argument. Compare the error flag with a correctly formatted but unknown ID.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab10_safe_call.py',
                code: `async def safe_call(client,name,args):
    if name!="lookup_loan":
        return {"error":"Denied operation"}
    if not isinstance(args,dict) or set(args)!={"book_id"}:
        return {"error":"Invalid fields"}
    if type(args["book_id"]) is not str or not args["book_id"].strip():
        return {"error":"Invalid ID"}
    return unpack(await client.call_tool(name,args))

async with connect() as client:
    bad = await client.call_tool("lookup_loan",{})
    print("Missing argument rejected:",bad.isError)
    assert bad.isError
    print(await safe_call(client,"lookup_loan",{"book_id":"B0"}))
    print(await safe_call(client,"write",{"book_id":"B7"}))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Missing argument rejected: True
{'error': 'Unknown book'}
{'error': 'Denied operation'}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeMcpLab(
      'agent-mcp-11-langgraph-mcp',
      11,
      'How do I combine LangGraph with MCP?',
      'Lab 11 · LangGraph + MCP',
      'Fetch live records inside an async MCP node, close the connection before interrupting, and route eligible vs blocked books cleanly.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Advanced',
        readTime: '4 min read',
        definition:
          'An asynchronous graph node can fetch an observation through MCP and return a state update. The graph then routes that state into a policy check, a review step or a stop condition.',
        leadParagraphs: [
          'Start with the loan ID. The lookup node opens an MCP connection, receives the record and closes the connection. A routing function checks eligibility. A missing, reserved or previously renewed book goes to the stop node. B7 reaches the proposal node and then pauses for a human decision.',
        ],
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'START → fetch via MCP → route',
              note: 'Save ordinary JSON data in the checkpoint — never keep a live stdio session open across an interrupt.',
              highlight: true,
              children: [
                { title: 'Blocked or unknown', note: 'Explain → END' },
                { title: 'Eligible', note: 'Calculate date → pause for review' },
                { title: 'After resume', note: 'Record simulated outcome → END' },
              ],
            },
          },
          { type: 'h2', text: 'Why close the server before pausing?', id: 'mcp11-close' },
          {
            type: 'p',
            text: 'An approval could take minutes or days. Keeping the example service connected while waiting would waste resources. The graph saves ordinary data instead of a live session. A real system should recheck current eligibility and the exact proposal before committing any approved change.',
          },
          {
            type: 'p',
            text: 'The graph uses the same in-memory checkpoint mechanism as the LangGraph Handbook Labs. The graph owns state and approval. The service only reports facts. The last node records a simulated result, so the notebook remains safe to rerun.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp11-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What happens if approval never arrives?',
            blocks: [
              {
                type: 'p',
                text: 'The graph remains paused while its checkpoint exists. A real application can expire proposals and require a fresh lookup. No response should be treated as approval.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Build the graph once below, then run all five scenarios in Lab 12.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab11_langgraph_mcp.py',
                code: `from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import interrupt, Command

class Ticket(TypedDict,total=False):
    book_id: str
    record: dict
    new_due: str
    outcome: str

async def fetch(state):
    async with connect() as client:
        data = await safe_call(client,"lookup_loan",{"book_id":state["book_id"]})
    return {"record":data}

def route(state):
    return "stop" if "final" in decide(state) else "propose"

def stop(state):
    return {"outcome":decide(state)["final"]}

def propose(state):
    return {"new_due":extend(state["record"]["due"])}

def review(state):
    yes = interrupt({"book":state["book_id"],"proposed":state["new_due"]})
    return {"outcome":"Simulated approval" if yes is True else "Declined"}

builder = StateGraph(Ticket)
for name,fn in [("fetch",fetch),("stop",stop),("propose",propose),("review",review)]:
    builder.add_node(name,fn)
builder.add_edge(START,"fetch")
builder.add_conditional_edges("fetch",route,{"stop":"stop","propose":"propose"})
builder.add_edge("propose","review")
builder.add_edge("review",END)
builder.add_edge("stop",END)
graph = builder.compile(checkpointer=InMemorySaver())
print("Ready:",sorted(builder.nodes))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Ready: ['fetch', 'propose', 'review', 'stop']`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeMcpLab(
      'agent-mcp-12-project-stop',
      12,
      'Project — Can the assistant stop at the right time?',
      'Lab 12 · Agent Evaluation Project',
      'Verify both outcome and path across 5 live MCP + LangGraph runs (2 paused for review, 3 stopped early) plus troubleshooting tips.',
      {
        sectionLabel: 'Agentic AI & MCP Labs',
        difficulty: 'Advanced',
        readTime: '4 min read',
        definition:
          'Agent evaluation checks both the final result and the path used to produce it. A correct-looking answer can conceal a skipped lookup, an unnecessary request or an improper approval step.',
        leadParagraphs: [
          'We expect only B7 to reach review. Run it twice, once for approval and once for refusal. B8 must stop because another reader reserved it. B9 must stop because the renewal was already used. B0 should produce an unknown-book result. A separate test checks that none of these scenarios changed the catalogue.',
        ],
        richBlocks: [
          {
            type: 'bars',
            title: 'Five local runs',
            items: [
              { label: 'Paused for review · 2', pct: 40 },
              { label: 'Stopped before review · 3', pct: 60 },
            ],
            caption: 'Both approval and refusal were exercised for B7. Every scenario reached its expected outcome.',
          },
          { type: 'h2', text: 'How to present this project', id: 'mcp12-present' },
          {
            type: 'p',
            text: 'Start with the decision diagram. Run a reserved-book case to show early stopping, then run an eligible case and inspect the proposal. Explain why a proposed date is different from a committed change. Show which parts use real MCP communication and which parts deliberately use rules.',
          },
          {
            type: 'p',
            text: 'For a next experiment, add B10 with a due date of 25 December and no reservation. Rebuild the temporary server so it sees the new record. Predict the date across the year boundary. Add an assertion for the proposed date rather than checking only the final approval message.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'mcp12-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Where would a real language model fit?',
            blocks: [
              {
                type: 'p',
                text: 'A model could extract a book ID from natural language and propose a tool request. Validate that request against the allowed schema and user permissions. Keep date arithmetic, eligibility and approval enforcement deterministic. Compare model proposals with a labelled set of ambiguous requests.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: The snippet below starts several short-lived subprocesses. Wait for the final summary. Decisions are supplied as test inputs rather than real approvals.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab12_eval_runs.py',
                code: `from uuid import uuid4
before = deepcopy(loans)
cases = [("B7",True,"Simulated approval"),("B7",False,"Declined"),
         ("B8",None,"Blocked: reserved"),("B9",None,"Blocked: renewal already used"),
         ("B0",None,"Unknown book")]
for key,answer,expected in cases:
    config = {"configurable":{"thread_id":str(uuid4())}}
    result = await graph.ainvoke({"book_id":key},config)
    paused = bool(result.get("__interrupt__"))
    assert paused == (answer is not None)
    if paused:
        proposal = result["__interrupt__"][0].value
        assert proposal == {"book":"B7","proposed":"2026-06-24"}
        result = await graph.ainvoke(Command(resume=answer),config)
    print(key,"review" if paused else "early stop","→",result["outcome"])
    assert result["outcome"]==expected
assert loans==before
print("All five scenarios passed. Original records unchanged.")`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `B7 review → Simulated approval
B7 review → Declined
B8 early stop → Blocked: reserved
B9 early stop → Blocked: renewal already used
B0 early stop → Unknown book
All five scenarios passed. Original records unchanged.`,
                  },
                ],
              },
            ],
          },
          { type: 'h2', text: 'Troubleshooting', id: 'mcp12-troubleshooting' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Server cannot start — Use local Jupyter, rerun the server setup after a restart and check that the kernel can launch a Python subprocess.',
              'Startup messages — The SDK printed request logs and a Pydantic settings warning about the lifespan annotation in the reference run. All assertions passed; an exception or missing final summary still needs investigation.',
              'Clean up — Run workspace.cleanup() in a final cell after disconnecting. The temporary file can be recreated by running Lab 08 again.',
            ],
          },
        ],
      }
    ),
  ],
};
