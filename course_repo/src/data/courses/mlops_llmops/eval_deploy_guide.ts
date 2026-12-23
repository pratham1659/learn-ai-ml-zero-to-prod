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
        readTime: "4 min read",
        leadParagraphs: [],
        richBlocks: [
  {
    "type": "p",
    "text": "Evaluation measures how well an AI system handles a set of tasks with clear success criteria."
  },
  {
    "type": "flow",
    "steps": [
      "Questions",
      "Collect replies",
      "Compare",
      "Improve"
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Scoring a tutor"
  },
  {
    "type": "p",
    "text": "A tutor answers 8 of 10 questions correctly. Two incorrect replies both involve dates."
  },
  {
    "type": "p",
    "text": "Accuracy is 8 ÷ 10 = 80%. Review the date questions separately to find what went wrong."
  },
  {
    "type": "bars",
    "title": "Tutor replies out of ten",
    "items": [
      {
        "label": "Correct · 8",
        "pct": 100.0
      },
      {
        "label": "Incorrect · 2",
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
    "text": "Imagine ten handbook questions. Eight have answers in the handbook and two ask about missing policies. Before running the assistant, write down the expected source and the points a correct answer must contain."
  },
  {
    "type": "p",
    "text": "For six of the eight answerable questions, the correct page appears in the first three results. Hit@3 is 6 ÷ 8 = 75%. Only five of those answers use the page correctly. Both unsupported questions receive a correct “I don’t know”."
  },
  {
    "type": "p",
    "text": "Overall accuracy is (5 + 2) ÷ 10 = 70%. The two search misses and one reading mistake require different fixes. Keep a few failed questions as examples when explaining your results."
  },
  {
    "type": "h3",
    "text": "10.3 Could returning more passages make the system worse?"
  },
  {
    "type": "p",
    "text": "Yes. More passages can help locate the correct source but can also introduce conflicting rules, increase prompt length and slow down replies. Compare retrieval success, answer quality and response time on the same questions."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p10-s3"
  },
  {
    "type": "list",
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
    "type": "p",
    "text": "Demonstrate how to apply the condition Double the database size Change the UI colour"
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
        "type": "p",
        "text": "Explain why Hit@2 is 2/3 but answer accuracy is 1/2. Check your reasoningTwo of three answerable questions retrieve the source. Only the first answer and the correct abstention are marked correct. Finding evidence and using it are separate skills."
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
        leadParagraphs: [],
        richBlocks: [
  {
    "type": "p",
    "text": "Deployment makes a working program available for people or other programs to use."
  },
  {
    "type": "flow",
    "steps": [
      "User",
      "App server",
      "Search and model",
      "Answer"
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Answering a reader"
  },
  {
    "type": "p",
    "text": "A reader asks your app “When does the library open?”"
  },
  {
    "type": "p",
    "text": "The app finds rule R3, checks that it mentions opening time and replies “9 AM, according to R3.” If the search fails, it should say the opening time is unknown."
  },
  {
    "type": "bars",
    "title": "Time per step in seconds",
    "items": [
      {
        "label": "Search · 0.2",
        "pct": 5.0
      },
      {
        "label": "Generation · 4",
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
    "type": "p",
    "text": "A reader types “How many books can I borrow?” The interface sends the question to your server. The server checks the request and decides which documents the reader may access."
  },
  {
    "type": "p",
    "text": "The search component returns R1. The model receives R1 and the question. Your application checks the source ID and returns the answer with a link to the rule. The interface displays “You can borrow four books” and lets the reader inspect R1."
  },
  {
    "type": "p",
    "text": "Imagine the search service stops responding. Set a time limit and tell the user the handbook could not be checked. A service failure is different from a successful search that finds no matching policy. Track these outcomes separately."
  },
  {
    "type": "h3",
    "text": "12.3 How do you describe this project in an interview?"
  },
  {
    "type": "p",
    "text": "Walk through one request, show one failure and explain a measured improvement. Include how you restricted access, what happens when the model is unavailable and how you would restore an earlier working version."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p12-s3"
  },
  {
    "type": "list",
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
    "type": "p",
    "text": "Only successful examples Only model size Measured results and known failures"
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
        "type": "p",
        "text": "Find the failure in the last result. Build a stronger version in three milestones. Check your reasoningThe last question asks for duration. The rule only gives quantity. First, add a duration rule and distinguish how long from how many. Second, replace retrieve with semantic or hybrid search and quote with a real model call that can abstain. Third, build 20 questions including 5 unsupported ones, compare against this baseline, then publish your API contract and results."
      }
    ]
  }
],
      },
    }
  ],
};
