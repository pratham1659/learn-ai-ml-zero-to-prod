import type { BlogLessonData } from '../../types/blog';
import type { Lesson, Module } from '../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeArchNoteLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'agent-blog-arch',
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

export const agentBlogArch: Module = {
  id: 'agent-blog-arch',
  order: 2,
  title: 'Agentic Architectures & Orchestration',
  shortTitle: 'Agentic Architectures',
  description:
    'Multi-agent systems, supervisor-worker, routers, graph orchestration, HITL approvals, safe DB tools, idempotency, failure handling, handoffs, and agentic RAG.',
  tone: 'lavender',
  lessons: [
    makeArchNoteLesson(
      'agent-blog-multi-agent',
      1,
      'What is a multi-agent system?',
      'Multi-Agent Systems',
      'Distribute specialized work across cooperating agents—only after benchmarking against a single-agent baseline.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'A multi-agent system distributes work across several specialized agents that communicate or coordinate toward a shared objective. One agent might retrieve evidence while another verifies it or prepares a response.',
        ],
        diagram: {
          caption: 'A coordinator can combine both outputs into a final answer. Compare against a single-agent baseline before adding more agents.',
          steps: [
            { id: 'res', label: 'Research agent', sublabel: 'collect evidence', detail: 'Gathers candidate passages, logs, or external records.', tone: 'sky' },
            { id: 'ver', label: 'Verification agent', sublabel: 'check claims', detail: 'Validates citations and detects unsupported assertions.', tone: 'amber' },
            { id: 'syn', label: 'Coordinator', sublabel: 'combine outputs', detail: 'Synthesizes verified results into the final response.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'Specialization can simplify individual instructions, but coordination introduces overhead, duplicated effort, and opportunities for error propagation. Multiple agents are useful only when they produce measurable improvements over a simpler single-agent or deterministic workflow.',
        ],
        crossLink: {
          label: 'Subgraphs & Multi-Agent Lab',
          description: 'See how LangGraph composes specialized subgraphs with clean boundaries.',
          lessonId: 'm7-l2-subgraphs',
        },
      }
    ),
    makeArchNoteLesson(
      'agent-blog-supervisor-worker',
      2,
      'What is a supervisor-worker architecture?',
      'Supervisor-Worker',
      'A central coordinator assigns tasks to specialized workers, validates outputs, and merges results.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'A supervisor-worker architecture uses a central coordinating component to assign tasks to specialized workers and combine their results. The supervisor may determine which worker is appropriate, manage dependencies, and request corrections.',
        ],
        diagram: {
          caption: 'The supervisor validates and combines worker results; specialization helps only when coordination adds measurable value.',
          steps: [
            { id: 'sup', label: 'Supervisor', sublabel: 'assigns tasks', detail: 'Routes sub-tasks A & B and enforces output contracts.', tone: 'stone' },
            { id: 'wa', label: 'Worker A', sublabel: 'retrieve', detail: 'Fetches scoped records or policy passages.', tone: 'sky' },
            { id: 'wb', label: 'Worker B', sublabel: 'summarize', detail: 'Transforms verified findings into concise structured output.', tone: 'amber' },
            { id: 'out', label: 'Validated merge', sublabel: 'final answer', detail: 'Checks completeness before returning to the user.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'Workers can be models, tools, or deterministic services. This structure provides centralized control but can create a bottleneck or single point of failure, so task boundaries and worker output contracts must be clear.',
        ],
      }
    ),
    makeArchNoteLesson(
      'agent-blog-router',
      3,
      'What is a router in an agentic system?',
      'Agent Routers',
      'Dispatch requests to the right workflow, tool, or agent based on intent, state, and user permissions.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'A router selects a destination such as a tool, agent, retrieval strategy, or deterministic workflow based on an input and current execution state. For example, billing questions might go to an account workflow while documentation questions use RAG.',
        ],
        diagram: {
          caption: 'An unknown or ambiguous intent should trigger a safe fallback or clarification. Route using the authenticated user’s available capabilities.',
          steps: [
            { id: 'in', label: 'Classify intent', sublabel: 'rules / LLM', detail: 'Inspects request plus authenticated capability scope.', tone: 'stone' },
            { id: 'bill', label: 'Billing intent', sublabel: 'account workflow', detail: 'Routes cleanly to deterministic account APIs.', tone: 'sky' },
            { id: 'doc', label: 'Docs intent', sublabel: 'knowledge RAG', detail: 'Routes to hybrid document retrieval and citations.', tone: 'sage' },
            { id: 'fb', label: 'Unknown intent', sublabel: 'safe fallback', detail: 'Asks clarifying question rather than guessing.', tone: 'amber' },
          ],
        },
        bodyParagraphs: [
          'Routing can rely on rules, classifiers, or model decisions. Evaluate misrouting rates and include safe fallback routes because incorrect routing can cause irrelevant answers or unauthorized requests.',
        ],
      }
    ),
    makeArchNoteLesson(
      'agent-blog-graph-orchestration',
      4,
      'What is graph-based agent orchestration?',
      'Graph Orchestration',
      'Model execution as typed nodes, conditional edges, shared state, and bounded cycles with checkpoints.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Graph-based orchestration represents execution as nodes performing operations and edges defining transitions. Shared state is passed between nodes, while conditional edges can support branching, retries, and bounded cycles.',
        ],
        diagram: {
          caption: 'Graph edges can branch or return to earlier nodes. Explicit conditions, durable state and step limits keep execution inspectable.',
          steps: [
            { id: 'st', label: 'Start node', sublabel: 'init state', detail: 'Loads input, permissions, and retry counters into shared state.', tone: 'stone' },
            { id: 'rt', label: 'Route by state', sublabel: 'conditional edge', detail: 'Applies explicit rules to select the next node.', tone: 'sky' },
            { id: 'nd', label: 'Tool / decision node', sublabel: 'read + patch state', detail: 'Performs one bounded step and returns state updates.', tone: 'amber' },
            { id: 'fn', label: 'Finish or checkpoint', sublabel: 'durable pause', detail: 'Saves progress for recovery, HITL review, or completion.', tone: 'lavender' },
          ],
          loopBack: { fromIndex: 2, toIndex: 1, label: 'bounded retry edge' },
        },
        bodyParagraphs: [
          'This makes complex workflows easier to inspect than unrestricted agent loops. Graph checkpoints can enable recovery and human approval. The graph itself does not guarantee correct decisions; state validation and tests remain essential.',
        ],
        crossLink: {
          label: 'StateGraph Anatomy Lab',
          description: 'Walk through nodes, edges, and shared state inside LangGraph.',
          lessonId: 'm1-l3-stategraph-anatomy',
        },
      }
    ),
    makeArchNoteLesson(
      'agent-blog-hitl',
      5,
      'What is human-in-the-loop execution?',
      'Human-in-the-Loop',
      'Pause automated runs before high-impact or irreversible actions and bind approval to exact arguments.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Human-in-the-loop execution pauses an automated process when human judgment or authorization is required. A reviewer may approve, modify, or reject an action before the system continues.',
        ],
        diagram: {
          caption: 'Approval must bind to the exact proposed action, scope and relevant arguments. Rejected actions must not execute.',
          steps: [
            { id: 'prop', label: 'Propose action', sublabel: 'pending payload', detail: 'Prepares exact target ID, amount, and scope without executing.', tone: 'stone' },
            { id: 'pau', label: 'Pause + show details', sublabel: 'checkpoint state', detail: 'Persists run state and surfaces readable impact summary.', tone: 'amber' },
            { id: 'rev', label: 'Human approves / rejects', sublabel: 'exact binding', detail: 'Reviewer signs off on this specific action—never reusable.', tone: 'sky' },
            { id: 'go', label: 'Continue or stop', sublabel: 'audit logged', detail: 'Executes only if approved; halts cleanly on rejection.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'It is especially valuable for irreversible operations, financial transactions, or ambiguous high-impact decisions. The workflow should preserve pending state, clearly explain the proposed action, and record the exact approval so it is not reused for unintended operations.',
        ],
        crossLink: {
          label: 'LangGraph Interrupt Lab',
          description: 'Step through durable pause-and-resume approvals with interrupt().',
          lessonId: 'm6-l2-interrupt',
        },
      }
    ),
    makeArchNoteLesson(
      'agent-blog-safe-db-queries',
      6,
      'How does an agent safely execute database queries?',
      'Safe DB Query Tools',
      'Expose narrow parameterized read-only tools scoped by authenticated identity, timeouts, and audit logs.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Expose a restricted query tool rather than unrestricted database credentials.',
        ],
        checklist: [
          { label: 'Identity', body: 'Derive tenant and user scope from authentication, not the model.' },
          { label: 'Input', body: 'Use typed parameters or parse generated SQL against an allowlist.' },
          { label: 'Privileges', body: 'Prefer read-only views and least-privilege credentials.' },
          { label: 'Limits', body: 'Enforce query timeouts, row limits and audit logging.' },
        ],
      }
    ),
    makeArchNoteLesson(
      'agent-blog-idempotency',
      7,
      'What is idempotency in agent tool execution?',
      'Tool Idempotency',
      'Ensure retries after timeouts return the original committed result instead of duplicating side effects.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Idempotency means repeating an operation with the same logical request does not create additional unintended effects. This matters when agents retry after timeouts, since the original operation may already have succeeded.',
        ],
        diagram: {
          caption: 'Store the idempotency key and operation result atomically inside the tool service.',
          steps: [
            { id: 'c1', label: 'Create order', sublabel: 'key: req-135', detail: 'Server commits order #88 and stores result under key req-135.', tone: 'stone' },
            { id: 'to', label: 'Network timeout', sublabel: 'ambiguous outcome', detail: 'Agent never received confirmation and cannot assume failure.', tone: 'coral' },
            { id: 'c2', label: 'Retry same key', sublabel: 'key: req-135', detail: 'Backend detects existing key instead of inserting a duplicate row.', tone: 'sky' },
            { id: 'ok', label: 'Return order #88', sublabel: 'no duplicate', detail: 'Safely returns the committed result to the agent.', tone: 'sage' },
          ],
        },
        callout: {
          kind: 'example',
          title: 'Duplicate order scenario',
          body: 'A create-order call with idempotency key order-request-135 times out after the server commits. A retry using the same key returns the existing order rather than creating a second one. Store the key and operation result atomically with the effect where practical.',
        },
        bodyParagraphs: [
          'A payment or order tool can accept an idempotency key, store the operation result, and return that result on repeated requests. Idempotency should be enforced by the tool service and backed by durable storage.',
        ],
      }
    ),
    makeArchNoteLesson(
      'agent-blog-tool-failures',
      8,
      'How should agents handle failed tool calls?',
      'Failed Tool Handling',
      'Classify errors into transient, permanent, ambiguous, and invalid-argument categories before retrying.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Classify failures into retryable errors, permanent errors, and ambiguous outcomes.',
        ],
        table: {
          headers: ['Failure type', 'Example', 'Response'],
          rows: [
            ['Transient', '429, temporary service outage', 'Bounded retry with backoff and jitter'],
            ['Permanent', 'Invalid permissions or forbidden operation', 'Stop and explain'],
            ['Ambiguous', 'Timeout after a write', 'Check recorded outcome before retry'],
            ['Invalid arguments', 'Missing required field', 'Validate and correct or ask user'],
          ],
        },
        bodyParagraphs: [
          'Provide the model with concise error details and maintain execution traces so failures can be diagnosed without repeatedly invoking the same broken tool.',
        ],
      }
    ),
    makeArchNoteLesson(
      'agent-blog-handoffs',
      9,
      'What is an agent handoff?',
      'Agent Handoffs',
      'Transfer task ownership with minimal scoped state, verified facts, and clear return conditions.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'A handoff transfers responsibility for a task from one agent to another, often because the receiving agent has more appropriate instructions, tools, or domain expertise. The transfer should include the relevant objective, state, evidence, and constraints while avoiding unnecessary sensitive information.',
        ],
        callout: {
          kind: 'example',
          title: 'Handoff payload',
          body: 'A support agent transfers a refund case to a billing specialist with the user goal, authenticated account reference, relevant order ID, already verified facts and outstanding question. Do not send unrelated conversation history or credentials.',
        },
        bodyParagraphs: [
          'Handoffs can improve specialization, but repeated or circular transfers create confusion. Define ownership, permitted destinations, and explicit conditions for returning control.',
        ],
      }
    ),
    makeArchNoteLesson(
      'agent-blog-agentic-rag',
      10,
      'What is agentic RAG?',
      'Agentic RAG',
      'Let an agent decide when to search, which source to query, and whether more evidence is needed—within limits.',
      {
        sectionLabel: 'Agentic Architectures',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Agentic RAG allows an agent to decide how retrieval should be used during task execution. It may decompose a question, select between data sources, evaluate evidence, and perform additional searches when necessary.',
        ],
        diagram: {
          caption: 'An agent may request additional evidence, subject to limits. Straightforward lookups often work better with simpler fixed RAG.',
          steps: [
            { id: 'q', label: 'Question', sublabel: 'multi-source need', detail: 'e.g. Incident triage needing runbooks, logs, and SQL stats.', tone: 'stone' },
            { id: 'src', label: 'Agent selects source', sublabel: 'docs / logs / DB', detail: 'Chooses the most relevant data store for the current gap.', tone: 'sky' },
            { id: 'call', label: 'Retrieve or call tool', sublabel: 'bounded steps', detail: 'Executes scoped search or read-only query tool.', tone: 'amber' },
            { id: 'ev', label: 'Evaluate + cite', sublabel: 'stop or loop', detail: 'Returns cited answer once evidence suffices or budget ends.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'For example, an incident investigation might combine runbooks, logs, and structured database results. The additional flexibility increases cost and failure modes, so retrieval decisions, budgets, citations, and stopping criteria should be explicitly evaluated.',
        ],
      }
    ),
  ],
};
