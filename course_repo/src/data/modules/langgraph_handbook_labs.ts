import type { BlogLessonData } from '../../types/blog';
import type { Lesson, Module } from '../../types/course';

const EMPTY_CODE = { filename: 'lab.py', snippet: '' };

function makeLangGraphLab(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'agent-langgraph-handbook-labs',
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

export const langGraphHandbookLabsModule: Module = {
  id: 'agent-langgraph-handbook-labs',
  order: 11,
  title: 'LangGraph Handbook Labs',
  shortTitle: 'LangGraph Labs',
  description:
    'Hands-on Labs 07–12 completing the handbook assistant: @tool vs retriever, StateGraph branching, InMemorySaver thread memory, human-in-the-loop interrupts, stream_mode tracing, and final evaluated project.',
  tone: 'accent',
  lessons: [
    makeLangGraphLab(
      'lg-lab-07-tool-vs-retriever',
      1,
      'How does a tool differ from a retriever?',
      'Lab 07 · Tool vs Retriever',
      'Wrap exact calendar math in @tool with validated inputs while keeping policy lookups inside retrievers.',
      {
        sectionLabel: 'LangGraph Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A tool is a named operation with an input schema and a description. The application can call it with validated arguments. A retriever specialises in finding relevant documents.',
        leadParagraphs: [
          'Imagine the user asks “What is 14 days after 10 June?” A language model may propose an operation. A date function performs the calculation exactly. A tool description tells a model when the operation is useful. Its arguments tell the application what information is needed.',
        ],
        richBlocks: [
          { type: 'h2', text: 'A calculation is not a policy decision', id: 'lg07-calc' },
          {
            type: 'table',
            headers: ['Component', 'Primary job', 'Output', 'Handbook example'],
            rows: [
              ['Retriever', 'Find relevant stored text', 'Document list + metadata', 'Fetch page 3 renewal rule'],
              ['Tool (@tool)', 'Execute a named, typed operation', 'Computed value / action result', 'due_date("2026-06-10", 14) → "2026-06-24"'],
            ],
          },
          {
            type: 'p',
            text: 'The tool below returns 24 June using elapsed calendar days. It does not verify library holidays, decide eligibility or update a real account. The program calls the tool explicitly. A model capable of tool calling could propose the same request, but the application still decides whether to execute it.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lg07-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why might you choose a direct tool call?',
            blocks: [
              {
                type: 'p',
                text: 'When the step is mandatory and the arguments are known, a direct call is predictable and avoids an extra model request. A model is useful when a request can mean several different operations.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Change the start date to 2026-12-25. Predict the year rollover before running.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab07_tool.py',
                code: `from datetime import date,timedelta
from langchain_core.tools import tool

@tool
def due_date(start: str, days: int) -> str:
    """Add calendar days to an ISO date and return the new ISO date."""
    if not 1 <= days <= 60:
        raise ValueError("Expected 1 to 60 days")
    return (date.fromisoformat(start)+timedelta(days=days)).isoformat()

print(due_date.name, list(due_date.args))
print(due_date.invoke({"start":"2026-06-10","days":14}))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `due_date ['start', 'days']
2026-06-24`,
                  },
                ],
              },
            ],
          },
        ],
        crossLink: {
          label: 'Structured Tool Binding',
          description: 'See how models propose tool_calls against typed Python @tool schemas.',
          lessonId: 'genai-m5-l2-tool-calling',
        },
      }
    ),
    makeLangGraphLab(
      'lg-lab-08-state-graph',
      2,
      'What is a state graph?',
      'Lab 08 · StateGraph',
      'Model shared state, Python node functions, and conditional edges that route 0, 1, or 2+ search matches cleanly.',
      {
        sectionLabel: 'LangGraph Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A state graph describes shared data, operations that update it and rules for choosing the next operation. State is the current record. A node is a function. An edge says where execution goes next.',
        leadParagraphs: [
          'Picture a service ticket. At first it contains a question. A search node adds matching passages. A routing function checks the number of passages. A reply node writes the result. Every node returns only the fields it changes.',
        ],
        widget: 'state-graph-trace',
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'START → search handbook',
              note: 'Count matching Document hits and route to the right reply node.',
              highlight: true,
              children: [
                { title: '0 matches · missing', note: 'Explain that evidence is missing' },
                { title: '1 match · quote', note: 'Show the rule and its page' },
                { title: '2 or more · clarify', note: 'Ask which policy the reader means' },
              ],
            },
            caption: 'Each branch ends after returning its reply.',
          },
          {
            type: 'p',
            text: 'START and END mark the entry and exit. A normal edge always leads to its destination. A conditional edge uses a routing function. Compiling the graph prepares it for execution. Calling invoke actually runs it.',
          },
          { type: 'h2', text: 'Why distinguish zero, one and many?', id: 'lg08-branches' },
          {
            type: 'p',
            text: 'If nothing matches, we report missing evidence. If one rule matches, we quote it. Multiple matches are a reason to clarify in this small demonstration. A production RAG workflow could combine several supporting passages. One keyword match by itself does not prove that the question was answered.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lg08-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why use a graph if I can write if statements?',
            blocks: [
              {
                type: 'p',
                text: 'You can write these decisions with plain Python. A graph becomes useful when you also want intermediate updates, checkpointing, resumption and a clear separation between routing and the work each step performs.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Run three questions below. Follow each route in the output. This graph uses actual retrieval and a source quotation rather than invented text.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab08_state_graph.py',
                code: `from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END

class Ticket(TypedDict, total=False):
    question: str
    hits: list[Document]
    reply: str

def search_node(state):
    return {"hits":retriever.invoke(state["question"])}

def choose(state):
    n = len(state["hits"])
    return "missing" if n==0 else "quote" if n==1 else "clarify"

def quote_node(state):
    return {"reply":format_docs(state["hits"])}

def missing_node(state):
    return {"reply":"No matching handbook rule. Please share more detail."}

def clarify_node(state):
    labels = [d.metadata["id"] for d in state["hits"]]
    return {"reply":"Which topic did you mean? "+", ".join(labels)}

builder = StateGraph(Ticket)
builder.add_node("search",search_node)
builder.add_edge(START,"search")
branches = {"quote":quote_node,"missing":missing_node,"clarify":clarify_node}
for name,fn in branches.items():
    builder.add_node(name,fn)
    builder.add_edge(name,END)
builder.add_conditional_edges("search",choose,{k:k for k in branches})
app = builder.compile()
questions = ["Can I renew a reserved book?", "Library parking price?", "Renew a card?"]
for q in questions:
    print(q, "→", app.invoke({"question":q})["reply"])`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Can I renew a reserved book? → [p3] You can renew a book once unless another reader has reserved it.
Library parking price? → No matching handbook rule. Please share more detail.
Renew a card? → Which topic did you mean? renew, pass`,
                  },
                ],
              },
            ],
          },
        ],
        crossLink: {
          label: 'StateGraph Anatomy Lesson',
          description: 'Explore nodes, edges, state updates, and compile/invoke visually.',
          lessonId: 'm1-l3-stategraph-anatomy',
        },
      }
    ),
    makeLangGraphLab(
      'lg-lab-09-memory-checkpoints',
      3,
      'How does a graph remember earlier turns?',
      'Lab 09 · Checkpoints & Memory',
      'Persist per-thread history snapshots using InMemorySaver, thread_id, and operator.add list reducers.',
      {
        sectionLabel: 'LangGraph Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A checkpoint is a saved snapshot of execution. A thread ID selects a sequence of snapshots for a conversation. A reducer specifies how a new value combines with an existing field.',
        leadParagraphs: [
          'Consider the exchange “What are the opening hours?” followed by “Say that again.” A single isolated call cannot know what “that” means. Store the earlier reply and explicitly choose to reuse it for this follow-up. Storing history alone does not teach the application how to interpret a pronoun.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Thread A · question', 'Save reply', 'Thread A · again', 'Read prior reply'],
            details: [
              'User A asks “Opening hours?” under configurable.thread_id = "A".',
              'operator.add appends the reply to thread A’s saved history list.',
              'User A sends “again” using the same thread ID.',
              'Node reads previous[-1] from thread A; thread B remains isolated.',
            ],
          },
          { type: 'h2', text: 'Replace a field or append to it?', id: 'lg09-reducers' },
          {
            type: 'p',
            text: 'A new question should replace the old question. A history list should usually retain earlier turns. In the next example Annotated attaches operator.add to the history field. If the saved history has two items and the node returns one new item, the result contains three. Returning the entire old list again would duplicate entries.',
          },
          {
            type: 'p',
            text: 'InMemorySaver holds snapshots in this Python process. Restarting the kernel loses them. If you need durable conversations, use an appropriate persistent checkpointer. Keep separate users in separate authorised threads. A thread ID alone is not an access-control system.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lg09-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How is conversation memory different from retrieval?',
            blocks: [
              {
                type: 'p',
                text: 'History records what people already said. Retrieval finds evidence in an external collection. A repeated claim in conversation can be wrong, so consult the current handbook when accuracy matters.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Compare A and B. The second thread should not inherit the first thread’s history. Rerunning this cell creates a fresh in-memory store.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab09_memory.py',
                code: `from typing import Annotated
import operator
from langgraph.checkpoint.memory import InMemorySaver

class Conversation(TypedDict, total=False):
    question: str
    history: Annotated[list[str],operator.add]

def remember(state):
    q = state["question"]
    previous = state.get("history",[])
    if q.lower()=="again":
        reply = previous[-1] if previous else "No previous answer."
    else:
        reply = app.invoke({"question":q})["reply"]
    return {"history":[reply]}

memory_builder = StateGraph(Conversation)
memory_builder.add_node("respond",remember)
memory_builder.add_edge(START,"respond")
memory_builder.add_edge("respond",END)
chat = memory_builder.compile(checkpointer=InMemorySaver())
def thread(name):
    return {"configurable":{"thread_id":name}}

for user,q in [("A","Opening hours?"),("A","again"),("B","again")]:
    result = chat.invoke({"question":q},thread(user))
    print(user, len(result["history"]), result["history"][-1])
assert len(chat.get_state(thread("A")).values["history"])==2`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `A 1 [p4] The library opens at 9 am and closes at 6 pm on weekdays.
A 2 [p4] The library opens at 9 am and closes at 6 pm on weekdays.
B 1 No previous answer.`,
                  },
                ],
              },
            ],
          },
        ],
        crossLink: {
          label: 'Checkpointers & Thread State',
          description: 'Inspect how snapshots persist across turns inside LangGraph.',
          lessonId: 'm6-l1-checkpointers',
        },
      }
    ),
    makeLangGraphLab(
      'lg-lab-10-human-interrupt',
      4,
      'How do I pause for a human decision?',
      'Lab 10 · Human Interrupts',
      'Pause execution with interrupt(), review a simulated loan extension, and resume safely on the same thread via Command(resume=...).',
      {
        sectionLabel: 'LangGraph Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'An interrupt pauses a running graph and presents a value for review. Resuming with a Command supplies the decision and continues from the saved thread.',
        leadParagraphs: [
          'Think of a proposed loan extension. First calculate a candidate date. Then show the current date, proposed date and request to a reviewer. Only after a decision should the program record an outcome. Our exercise writes a simulation message in memory. It never changes a real account.',
        ],
        widget: 'hitl-review-sim',
        richBlocks: [
          { type: 'h2', text: 'What happens during resume?', id: 'lg10-resume' },
          {
            type: 'p',
            text: 'LangGraph restarts the interrupted node from its beginning. Code before interrupt may run again. Keep it safe to repeat. Put actions such as committing a confirmed change in a separate step and design them so retries cannot duplicate the action.',
          },
          {
            type: 'p',
            text: 'The configuration matters. Use the same thread ID for the original request and the resume command. Sending a new question to a different thread starts a separate flow. Only an explicit True in this example counts as approval.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lg10-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Can an interrupt survive a kernel restart?',
            blocks: [
              {
                type: 'p',
                text: 'Only if the checkpoint state is stored durably and the application can restore the same thread. This notebook uses an in-memory saver, so restart the exercise after a kernel restart.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Inspect the proposal before choosing. Both outcomes are simulations. The dates here illustrate an assumed 14-day extension, not an additional handbook rule.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab10_interrupt.py',
                code: `from langgraph.types import interrupt, Command

class Review(TypedDict, total=False):
    start: str
    proposed: str
    approved: bool
    outcome: str

def propose(state):
    return {"proposed":due_date.invoke({"start":state["start"],"days":14})}

def review(state):
    decision = interrupt({"current":state["start"],"proposed":state["proposed"]})
    return {"approved":decision is True}

def finish(state):
    return {"outcome":"Simulated approval: "+state["proposed"]
            if state["approved"] else "Declined. No change."}

flow = StateGraph(Review)
for name,fn in [("propose",propose),("review",review),("finish",finish)]:
    flow.add_node(name,fn)
for a,b in [(START,"propose"),("propose","review"),("review","finish"),("finish",END)]:
    flow.add_edge(a,b)
review_app = flow.compile(checkpointer=InMemorySaver())
for name,decision in [("yes",True),("no",False)]:
    cfg = thread(name)
    paused = review_app.invoke({"start":"2026-06-10"},cfg)
    print("Waiting:",paused["__interrupt__"][0].value)
    done = review_app.invoke(Command(resume=decision),cfg)
    assert done["approved"] is decision
    print(done["outcome"])`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Waiting: {'current': '2026-06-10', 'proposed': '2026-06-24'}
Simulated approval: 2026-06-24
Waiting: {'current': '2026-06-10', 'proposed': '2026-06-24'}
Declined. No change.`,
                  },
                ],
              },
            ],
          },
        ],
        crossLink: {
          label: 'Interrupts & Resume Lab',
          description: 'Walk through LangGraph pause/resume mechanics visually.',
          lessonId: 'm6-l2-interrupt',
        },
      }
    ),
    makeLangGraphLab(
      'lg-lab-11-inspect-trace',
      5,
      'How do I inspect a wrong answer?',
      'Lab 11 · Tracing & Debugging',
      'Stream per-node state updates with stream_mode="updates" to pinpoint the exact step where a workflow went wrong.',
      {
        sectionLabel: 'LangGraph Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A graph update tells you which node ran and what it changed. Streaming updates lets you locate the first step where the result diverges from your expectation.',
        leadParagraphs: [
          'An answer about opening hours to “What are the parking hours?” is a useful failure. The hours keyword triggers the hours rule, but parking has no handbook policy. The graph follows its routing rule correctly. The mistake starts when a weak keyword match is accepted as adequate evidence.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Use a trace to choose the right fix', id: 'lg11-diagnose' },
          {
            type: 'table',
            headers: ['Trace symptom', 'Where to look', 'Fix'],
            rows: [
              ['search returns [] for a valid question', 'Retrieval / keywords / embeddings', 'Improve search coverage'],
              ['Multiple useful docs appear, wrong ones kept', 'Routing / filtering', 'Adjust conditional edge or ranking'],
              ['Right evidence shown, invented detail in reply', 'Prompt / generation', 'Tighten grounding & abstention'],
            ],
          },
          {
            type: 'p',
            text: 'Use stream_mode="updates" for changes from each node. Use stream_mode="values" for the complete state at each step. This is a different kind of streaming from receiving fragments of generated text. Log only what you need for a diagnosis.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lg11-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How do you prevent a retry loop from running forever?',
            blocks: [
              {
                type: 'p',
                text: 'Track the number of attempts in state. Route to a stop or clarification step once the limit is reached. Also set an execution limit as a backstop and keep an example that exercises the stop path.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Trace the unsupported question first. Then trace an ambiguous question. Notice where the two paths diverge.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab11_trace.py',
                code: `for q in ["What are the parking hours?", "Renew a card?"]:
    print(q)
    for event in app.stream({"question":q},stream_mode="updates"):
        for node,change in event.items():
            if node=="search":
                print(node, [d.metadata["id"] for d in change["hits"]])
            else:
                print(node,change["reply"])`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `What are the parking hours?
search ['hours']
quote [p4] The library opens at 9 am and closes at 6 pm on weekdays.
Renew a card?
search ['renew', 'pass']
clarify Which topic did you mean? renew, pass`,
                  },
                ],
              },
            ],
          },
        ],
        crossLink: {
          label: 'Streaming Graph Updates',
          description: 'Explore updates vs values streaming modes across LangGraph nodes.',
          lessonId: 'm7-l1-streaming',
        },
      }
    ),
    makeLangGraphLab(
      'lg-lab-12-handbook-project',
      6,
      'Project — Build a handbook assistant with a review path',
      'Lab 12 · Handbook Project',
      'Combine a LangChain scope Runnable, PromptTemplate, and LangGraph routing — measure before/after and inspect unseen failures.',
      {
        sectionLabel: 'LangGraph Labs',
        difficulty: 'Advanced',
        readTime: '4 min read',
        definition:
          'A workflow contract defines what the program should return for each kind of request. Write the examples before changing the graph so you can measure the effect of your change.',
        leadParagraphs: [
          'Our assistant should quote a supported rule, decline unsupported parking questions and clarify a request that mixes renewal and card replacement. Keep the due-date review flow separate. Answering a policy question should never change a loan.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Connect LangChain and LangGraph', id: 'lg12-connect' },
          {
            type: 'p',
            text: 'The project wraps a small scope check in a Runnable. The first graph node invokes that Runnable. In-scope questions continue to retrieval. Other questions go straight to the missing-evidence node. The quotation branch runs a prompt template and a text parser to format the exact source. No trained model is required to copy a quotation.',
          },
          {
            type: 'bars',
            title: 'Practice cases with the expected text marker',
            items: [
              { label: 'Original · 4/5', pct: 80 },
              { label: 'Revised · 5/5', pct: 100 },
            ],
            caption: 'Five known examples measure these specific routes. The unseen cafeteria question still fails.',
          },
          {
            type: 'p',
            text: 'The scope check is deliberately narrow. It fixes the parking example and will still miss “What are the cafeteria hours?” A handwritten exclusion list cannot cover every unsupported topic. For a stronger project, evaluate whether each passage actually answers the question and build a set of unseen questions before tuning the policy.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lg12-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How would you add a local model?',
            blocks: [
              {
                type: 'p',
                text: 'Keep retrieval and routing independent. Replace only the quote node with a prompt, local generation and parsing chain. Preserve page IDs, review citations and compare the generated response with the original quote. The graph can keep the same input and output fields.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Compare the original graph with a revised graph on five specified examples. Then run one unseen example (“What are the cafeteria hours?”) and explain the remaining weakness.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab12_handbook_project.py',
                code: `class Request(Ticket,total=False):
    eligible: bool

scope = clean | RunnableLambda(lambda q:not re.search(r"\\bparking\\b",q))
from langchain_core.prompts import PromptTemplate
render = (PromptTemplate.from_template("Handbook: {evidence}")
          | RunnableLambda(lambda p:p.to_string()) | StrOutputParser())

project = StateGraph(Request)
project.add_node("scope",lambda s:{"eligible":scope.invoke(s["question"])})
project.add_node("search",search_node)
project.add_node("missing",missing_node)
project.add_node("clarify",clarify_node)
def cite(state):
    return {"reply":render.invoke({"evidence":format_docs(state["hits"])})}
project.add_node("quote",cite)
project.add_edge(START,"scope")
project.add_conditional_edges("scope",lambda s:"search" if s["eligible"] else "missing",
                              {"search":"search","missing":"missing"})
project.add_conditional_edges("search",choose,{k:k for k in branches})
for name in branches:
    project.add_edge(name,END)
assistant = project.compile()
cases = [(questions[0],"[p3]"),(questions[1],"No matching"),
         (questions[2],"Which topic"),("What are the parking hours?","No matching"),
         ("How many days can students borrow books?","[p1]")]
def evaluate(graph):
    return sum(expected in graph.invoke({"question":q})["reply"] for q,expected in cases)
print("Original:",evaluate(app),"/",len(cases))
print("Revised:",evaluate(assistant),"/",len(cases))
assert evaluate(assistant)==len(cases)
print("Unseen failure:",assistant.invoke({"question":"What are the cafeteria hours?"})["reply"])`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Original: 4 / 5
Revised: 5 / 5
Unseen failure: Handbook: [p4] The library opens at 9 am and closes at 6 pm on weekdays.`,
                  },
                ],
              },
            ],
          },
          { type: 'h2', text: 'Final exercise', id: 'lg12-final' },
          {
            type: 'p',
            text: 'Demo challenge — Add five unseen questions. Record the expected page or fallback before running them. Explain the first wrong turn in each failed trace.',
          },
        ],
        docLinks: [
          {
            source: 'LangChain',
            label: 'Chat models',
            url: 'https://docs.langchain.com/oss/python/langchain/models',
          },
          {
            source: 'LangGraph',
            label: 'Graph API',
            url: 'https://docs.langchain.com/oss/python/langgraph/graph-api',
          },
          {
            source: 'LangGraph',
            label: 'Checkpointing and threads',
            url: 'https://docs.langchain.com/oss/python/langgraph/persistence',
          },
          {
            source: 'LangGraph',
            label: 'Interrupts and resumption',
            url: 'https://docs.langchain.com/oss/python/langgraph/interrupts',
          },
        ],
        crossLink: {
          label: 'Deploy & Capstone Architecture',
          description: 'Scale your evaluated LangGraph assistant toward a multi-agent production capstone.',
          lessonId: 'm7-l3-deploy-capstone',
        },
      }
    ),
  ],
};
