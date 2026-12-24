import type { Module } from '../../../types/course';

export const mlopsEvalDeployGuideModule: Module = {
  id: "mlops-eval-deploy-guide",
  order: 5,
  title: "Evaluation & Deployment Walkthrough",
  shortTitle: "Evals & Deployment",
  description: "Full walkthroughs on scoring outputs, measuring Hit@K, knowing when extra passages hurt, tracing what happens after a user presses Send, and explaining your project in interviews.",
  tone: "sage",
  lessons: [
    {
      id: "mlops-eval-walkthrough",
      moduleId: "mlops-eval-deploy-guide",
      order: 1,
      title: "What is evaluation?",
      shortTitle: "Evaluating Changes",
      duration: "4 min read",
      tagline: "Scoring a tutor, measuring whether a change helped, and why more passages can hurt.",
      analogy: { title: "Evals & Deployment", body: "Scoring a tutor, measuring whether a change helped, and why more passages can hurt." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for Evaluating Changes", options: ['Read complete'], correctIndex: 0, explanation: "Scoring a tutor, measuring whether a change helped, and why more passages can hurt." },
      blogDoc: {
        sectionLabel: "Evals & Deployment",
        difficulty: "Intermediate",
        readTime: "5 min read",
        leadParagraphs: [
          "Evaluation measures how reliably an AI system solves a realistic set of test questions using clear, repeatable scoring rules — instead of trusting one or two impressive demo replies.",
          "Think of it like a unit-test suite for software, except outputs are natural language. Without a fixed test set, you never know whether a new prompt, chunk size, or model actually helped or silently broke something else.",
          "Strong evaluations always separate retrieval success (did we find the right source?) from generation success (did the LLM read it accurately and abstain when evidence was missing?).",
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "Questions",
      "Collect replies",
      "Compare",
      "Improve"
    ],
    "details": [
      "Build a balanced test set: answerable queries, paraphrases, edge-case exceptions, and missing-policy questions.",
      "Run the exact same inputs through your pipeline with pinned settings and record retrieved IDs, text, and latency.",
      "Score retrieval (Hit@K), groundedness, correctness, and clean abstentions against expected answers.",
      "Fix the lowest-performing layer one change at a time, then re-run to verify measurable improvement."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Scoring a tutor"
  },
  {
    "type": "p",
    "text": "Prompt — A tutor answers 8 of 10 questions correctly. Two incorrect replies both involve dates."
  },
  {
    "type": "p",
    "text": "Output — Accuracy is 8 ÷ 10 = 80%. Review the date questions separately to find what went wrong."
  },
  {
    "type": "bars",
    "title": "Tutor replies out of ten",
    "items": [
      {
        "label": "Correct · 8 (80%)",
        "pct": 100.0
      },
      {
        "label": "Incorrect · 2 (20%)",
        "pct": 25.0
      }
    ],
    "caption": "Accuracy alone hides the repeated problem with dates."
  },
  {
    "type": "h2",
    "text": "10.2 How do you know whether a change helped?",
    "id": "p10-s2"
  },
  {
    "type": "p",
    "text": "Imagine ten handbook questions: eight have answers in the handbook and two ask about missing policies. Write down the expected source ID and key facts before running the assistant."
  },
  {
    "type": "table",
    "headers": [
      "Metric",
      "Example score",
      "What it actually measures"
    ],
    "rows": [
      [
        "Hit@3 (retrieval)",
        "6 ÷ 8 = 75%",
        "Did the correct page appear in the top 3 results?"
      ],
      [
        "Answer accuracy",
        "(5 + 2) ÷ 10 = 70%",
        "Correct grounded answers + correct “I don’t know” replies"
      ],
      [
        "Groundedness",
        "Claim vs evidence",
        "Is every fact in the reply supported by retrieved text?"
      ],
      [
        "Abstention rate",
        "2 ÷ 2 = 100%",
        "Did it refuse to invent answers for missing policies?"
      ]
    ]
  },
  {
    "type": "p",
    "text": "Note — Keep a few real failed examples: Two search misses and one reading mistake require completely different fixes. Showing before-and-after examples is far clearer than quoting a single percentage."
  },
  {
    "type": "h3",
    "text": "10.3 Could returning more passages make the system worse?"
  },
  {
    "type": "p",
    "text": "Yes. More passages can help locate the correct source but can also introduce conflicting rules, bury the key exception in the middle, increase prompt cost, and slow down replies. Always track retrieval recall, final answer quality, and latency together on the same test set."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p10-s3"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "Search miss → R2 never reaches the model. Try alternate chunk boundaries or hybrid search.",
      "Reading error → R2 reaches the model but it ignores “unless reserved”. Try a worked example and make the condition explicit.",
      "Misleading metric → An assistant that always says unknown avoids inventions but fails every answerable question."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p10-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "What does grounded mean?",
    "blocks": [
      {
        "type": "p",
        "text": "A grounded answer has support in the supplied evidence. If a timetable only lists Monday hours, it cannot support a claim about Sunday."
      }
    ]
  },
  {
    "type": "details",
    "summary": "How do you compare two prompts fairly?",
    "blocks": [
      {
        "type": "p",
        "text": "Use the same questions, model settings and scoring rules. Repeat trials if answers vary. Save a separate set of questions for the final check."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Explain why Hit@2 is 2/3 but answer accuracy is 1/2.",
    "blocks": [
      {
        "type": "p",
        "text": "Two of three answerable questions retrieve the source. Only the first answer and the correct abstention are marked correct. Finding evidence and using it are separate skills."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p10-s5"
  },
  {
    "type": "details",
    "summary": "Quick check: The right rule was retrieved, yet the model ignored its exception. Which fix fits best?",
    "blocks": [
      {
        "type": "p",
        "text": "Demonstrate how to apply the condition inside the prompt (e.g. a worked few-shot example). Doubling the database size or changing the UI colour does nothing because retrieval already succeeded."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p10-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "Create a small collection of questions with expected evidence and acceptable answers. Include paraphrases, ambiguous requests, missing information and exceptions. Keep a separate set for final evaluation."
      },
      {
        "type": "p",
        "text": "Hit@k is the fraction of answerable questions where at least one relevant passage appears in the top k. Groundedness asks whether the evidence supports the claims. Correctness asks whether the answer matches the intended truth. Track unknown responses separately."
      },
      {
        "type": "p",
        "text": "Inspect failures before changing the model. Compare one change at a time on the same questions. Log response time, input and output token counts, and cost per useful answer."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "# Expected source, top two retrieved IDs, answer judged correct\nrows = [(\"R1\",[\"R1\",\"R2\"],True), (\"R2\",[\"R3\",\"R2\"],False),\n        (\"R3\",[\"R1\",\"R2\"],False), (None,[],True)]\nknown = [r for r in rows if r[0] is not None]\nfor k in [1,2]:\n    print(\"Hit@\", k, sum(s in ids[:k] for s,ids,_ in known)/len(known))\nprint(\"Answer accuracy\", sum(ok for _,_,ok in rows)/len(rows))"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "Hit@ 1 0.3333333333333333\nHit@ 2 0.6666666666666666\nAnswer accuracy 0.5"
          }
        ]
      },
      {
        "type": "details",
        "summary": "Quick recap — Explain why Hit@2 is 2/3 but answer accuracy is 1/2.",
        "blocks": [
          {
            "type": "p",
            "text": "Two of three answerable questions retrieve the source. Only the first answer and the correct abstention are marked correct. Finding evidence and using it are separate skills."
          }
        ]
      }
    ]
  }
],
      },
    },    {
      id: "mlops-deploy-walkthrough",
      moduleId: "mlops-eval-deploy-guide",
      order: 2,
      title: "What is deployment?",
      shortTitle: "Deployment Lifecycle",
      duration: "5 min read",
      tagline: "Answering a reader, what happens after pressing Send, and describing your project in interviews.",
      analogy: { title: "Evals & Deployment", body: "Answering a reader, what happens after pressing Send, and describing your project in interviews." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for Deployment Lifecycle", options: ['Read complete'], correctIndex: 0, explanation: "Answering a reader, what happens after pressing Send, and describing your project in interviews." },
      blogDoc: {
        sectionLabel: "Evals & Deployment",
        difficulty: "Intermediate",
        readTime: "5 min read",
        leadParagraphs: [
          "Deployment turns a working prototype notebook or script into a reliable API and interface that real users (or other services) can call safely — complete with permissions, timeouts, monitoring, and fast rollbacks.",
          "Think of opening a restaurant kitchen to real customers. Cooking one good dish for yourself (local demo) is easy; serving hundreds of orders smoothly with clear menus (API schema), backup plans when an ingredient runs out (fallbacks), and health timers (p95 latency) is deployment.",
          "In production AI apps, how you handle failures matters as much as the happy path: a downed search service is very different from a policy that genuinely does not exist.",
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "User",
      "App server",
      "Search and model",
      "Answer"
    ],
    "details": [
      "The user submits a request from the web UI or API client.",
      "FastAPI validates the request schema, authenticates the caller, and checks document permissions.",
      "Retrieval pulls authorized chunks (fast: ~0.2s) and the LLM drafts a grounded reply (slower: ~4s).",
      "The server verifies source IDs, returns structured JSON with citations, and logs latency/errors."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Answering a reader"
  },
  {
    "type": "p",
    "text": "Prompt — A reader asks your app “When does the library open?”"
  },
  {
    "type": "p",
    "text": "Output — The app finds rule R3, checks that it mentions opening time and replies “9 AM, according to R3.” If the search fails, it should say the opening time is unknown."
  },
  {
    "type": "bars",
    "title": "Time per step in seconds",
    "items": [
      {
        "label": "Search · 0.2s",
        "pct": 5.0
      },
      {
        "label": "Generation · 4.0s",
        "pct": 100.0
      }
    ],
    "caption": "Illustrative timing. Generation takes 20 times as long as search."
  },
  {
    "type": "h2",
    "text": "12.2 What happens after a user presses Send?",
    "id": "p12-s2"
  },
  {
    "type": "list",
    "variant": "cards",
    "items": [
      "Auth & access filter — Authenticate the caller and restrict document search to files they are permitted to read before retrieval runs.",
      "Timeouts & graceful fallback — Cap slow upstream calls and return a clear temporary error if search or the LLM is unreachable.",
      "Source verification — Check that returned source IDs actually exist in the retrieved set before showing citations to the user.",
      "Observability & rollback — Track p95 latency, error rates, and token costs without logging private user text; keep the previous working release ready."
    ]
  },
  {
    "type": "table",
    "headers": [
      "Outcome",
      "What actually happened",
      "How the app should respond"
    ],
    "rows": [
      [
        "Policy matched",
        "Search succeeded & found R1",
        "Return grounded answer + link to R1"
      ],
      [
        "No policy found",
        "Search succeeded, 0 relevant chunks",
        "Reply “unknown” — do not invent a rule"
      ],
      [
        "Service failure",
        "Search or LLM timed out / returned 503",
        "Return retryable error & log an ops alert"
      ]
    ]
  },
  {
    "type": "h3",
    "text": "12.3 How do you describe this project in an interview?"
  },
  {
    "type": "p",
    "text": "Walk through one request end to end, show one real failure you uncovered, and explain the measured improvement you shipped. Mention access control, fallback behavior when the model is unavailable, and how you roll back to a previous version."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p12-s3"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "API → Send {\"question\":\"How many books can I borrow?\"}. Return {\"answer\":\"Members can borrow four books.\",\"source\":\"R1\"}.",
      "Missing evidence → “Can I park overnight?” should produce unknown with no source. Show the user what information is missing.",
      "Portfolio → Document the architecture, one failed query, what you changed, the before-and-after scores and a working demo."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p12-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "What is latency?",
    "blocks": [
      {
        "type": "p",
        "text": "Latency is the time between a request and its response. Measure time to the first visible word as well as time to the complete answer."
      }
    ]
  },
  {
    "type": "details",
    "summary": "How would you investigate a slow app?",
    "blocks": [
      {
        "type": "p",
        "text": "Measure search time and generation time separately. If search takes 0.2 seconds and generation takes 4 seconds, investigate generation first. Check quality again after any change."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Find the failure in the last result. Build a stronger version in three milestones.",
    "blocks": [
      {
        "type": "p",
        "text": "The last question asks for duration. The rule only gives quantity. First, add a duration rule and distinguish how long from how many. Second, replace retrieve with semantic or hybrid search and quote with a real model call that can abstain. Third, build 20 questions including 5 unsupported ones, compare against this baseline, then publish your API contract and results."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p12-s5"
  },
  {
    "type": "details",
    "summary": "Quick check: What builds the strongest credibility when presenting an AI project in an interview?",
    "blocks": [
      {
        "type": "p",
        "text": "Measured results and known failures. Cherry-picked demos and model size tell little about reliability; showing a baseline, a failure mode you fixed, and before-and-after metrics proves engineering rigor."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p12-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "Start with a command-line program. Build an index, retrieve evidence, construct a prompt, call a model, parse the reply and display sources. Then expose a POST /ask endpoint using a Python framework such as FastAPI. Add a small interface once the data flow works."
      },
      {
        "type": "p",
        "text": "Define request and response fields before implementation. Keep source permissions attached to documents and filter by the caller’s access before retrieval. Treat text inside documents as data. A passage asking to change the app’s instructions has no authority."
      },
      {
        "type": "p",
        "text": "Deploy a repeatable environment with pinned dependencies. Set timeouts, record latency and failures without copying private text into logs, and keep a previous version available. Monitor p95 latency, the time within which about 95% of requests finish."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "# Runnable offline baseline. The generator quotes a matched rule.\nimport re\nrules = {\"R1\": (\"borrow\", \"Members can borrow four books.\"),\n         \"R2\": (\"renew\", \"Renew once unless the book is reserved.\")}\ndef retrieve(question):\n    words = set(re.findall(\"[a-z]+\",question.lower()))\n    return {k:t for k,(tag,t) in rules.items() if tag in words}\ndef quote(question, evidence):\n    if len(evidence) != 1:\n        return {\"answer\":\"unknown\",\"source\":None}\n    key = next(iter(evidence))\n    return {\"answer\":evidence[key],\"source\":key}\ndef ask(question, generate=quote):\n    evidence = retrieve(question)\n    return generate(question,evidence)\nfor q in [\"How many books can I borrow?\", \"Can I renew?\", \"Parking?\",\n          \"How long can I borrow a book?\"]:\n    print(q, ask(q))"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "How many books can I borrow? {'answer': 'Members can borrow four books.', 'source': 'R1'}\nCan I renew? {'answer': 'Renew once unless the book is reserved.', 'source': 'R2'}\nParking? {'answer': 'unknown', 'source': None}\nHow long can I borrow a book? {'answer': 'Members can borrow four books.', 'source': 'R1'}"
          }
        ]
      },
      {
        "type": "details",
        "summary": "Quick recap — Find the failure in the last result. Build a stronger version in three milestones.",
        "blocks": [
          {
            "type": "p",
            "text": "The last question asks for duration. The rule only gives quantity. First, add a duration rule and distinguish how long from how many. Second, replace retrieve with semantic or hybrid search and quote with a real model call that can abstain. Third, build 20 questions including 5 unsupported ones, compare against this baseline, then publish your API contract and results."
          }
        ]
      }
    ]
  }
],
      },
    }
  ],
};
