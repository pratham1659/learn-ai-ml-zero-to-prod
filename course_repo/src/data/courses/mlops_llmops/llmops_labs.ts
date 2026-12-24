import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'llmops_lab.py', snippet: '' };

function makeLlmopsLab(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'mlops-llmops-labs',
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

export const mlopsLlmopsLabsModule: Module = {
  id: 'mlops-llmops-labs',
  order: 6,
  title: 'LLMOps Practical Labs',
  shortTitle: 'LLMOps Labs',
  description:
    'Turn the campus timetable assistant into a production FastAPI service: async concurrency, SSE streaming, manifest versioning, groundedness evals, injection guardrails, p95 latency, caching, cost, Docker, and release gating.',
  tone: 'mint',
  lessons: [
    makeLlmopsLab(
      'mlops-lab-01-notebook-to-service',
      1,
      'What changes when a notebook becomes a service?',
      'Lab 01 · Notebook to Service',
      'Operate the whole application — contract, evidence, prompts, evaluation, monitoring, and rollback — not just a model endpoint.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'LLMOps is the practice of building, evaluating, releasing and monitoring applications that use language models. The unit you operate is the whole application, including the evidence, prompts and tools behind each reply.',
        leadParagraphs: [
          'Your multimodal timetable assistant read a notice. Now imagine a student asks the same question from a phone every Friday. The app must give a reliable answer even after a timetable edit, a slow model call or a software update. A notebook cell that worked yesterday gives you no way to tell which version a student used today.',
        ],
        callout: {
          kind: 'note',
          title: 'Jupyter setup · Python 3.12 (Would you ship this assistant?)',
          body: 'Install %pip install fastapi==0.141.1 httpx==0.28.1 uvicorn==0.52.1 "pydantic>=2.7,<3" and restart your kernel. The API uses a local timetable and a deterministic formatter — no model download or paid account required.',
        },
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Service lifecycle',
              note: 'A server can return HTTP 200 while its answers are wrong — evaluate the full stack.',
              highlight: true,
              children: [
                { title: 'Build', note: 'API contract, evidence and generation' },
                { title: 'Evaluate', note: 'Accuracy, cost, latency and missing evidence' },
                { title: 'Operate', note: 'Monitor, compare releases and roll back' },
              ],
            },
          },
          { type: 'h2', text: 'Trace a single request', id: 'ops01-trace' },
          {
            type: 'p',
            text: 'The phone sends Friday and close. The service checks these inputs, finds the correct row and returns 4 PM with its source. An optional model could turn that value into a friendly sentence. Keep the exact time separate so generated prose cannot silently change the official value.',
          },
          {
            type: 'p',
            text: 'The labs use the three fictional timetable rows. A deterministic formatter stands in for model output. This isolates the operations you are learning and keeps the exercise free of inference fees. We will introduce a deliberate regression and see whether our release process catches it.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops01-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How does LLMOps differ from ordinary application operations?',
            blocks: [
              {
                type: 'p',
                text: 'Both monitor errors, availability and performance. LLM applications also need checks for grounded answers, prompt changes, token usage, model versions and retrieval quality. A server can be healthy while its answers are wrong.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Inspect the service inputs below. Predict the difference between a missing Sunday row and a confirmed Sunday closure.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops01_resolve.py',
                code: `import asyncio, json, math, time, statistics, hashlib
from pathlib import Path
from tempfile import mkdtemp
from importlib.metadata import version
rows = [("DAY","OPEN","CLOSE"),("Monday","9 AM","6 PM"),
        ("Friday","9 AM","4 PM"),("Saturday","10 AM","2 PM")]
table = {day:{"open":start,"close":end} for day,start,end in rows[1:]}
def resolve(day, action):
    if day not in table:
        return {"value":None, "source":None, "status":"unknown"}
    return {"value":table[day][action], "source":f"notice-v2/p1/{day}/{action}",
            "status":"supported"}
print(resolve("Friday","close"))
print(resolve("Sunday","close"))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `{'value': '4 PM', 'source': 'notice-v2/p1/Friday/close', 'status': 'supported'}
{'value': None, 'source': None, 'status': 'unknown'}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-02-fastapi-contract',
      2,
      'How does FastAPI turn a function into an endpoint?',
      'Lab 02 · FastAPI Contract',
      'Validate incoming day/action payloads with strict Pydantic schemas and distinguish 200 supported, 200 unknown, and 422 invalid.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'An API contract defines what a caller sends and what the service returns. FastAPI maps an HTTP method and a path to a Python function. Pydantic validates structured data against a declared schema.',
        leadParagraphs: [
          'A caller sends a JSON object with day and action. The endpoint accepts a real weekday and one of two actions. The return type declares the time, the evidence reference and the answer status. This makes missing information visible to the caller.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['POST /ask', 'Validate fields', 'Find row', 'Build response', 'Return JSON'],
            details: [
              'Receives JSON payload holding {"day": ..., "action": ...}.',
              'Pydantic rejects unknown fields or invalid day names with HTTP 422.',
              'Looks up the verified timetable row or returns status="unknown".',
              'Validates outgoing JSON against response_model=Reply.',
              'Returns HTTP 200 with structured value, source, and status.',
            ],
          },
          { type: 'h2', text: 'Three outcomes you should distinguish', id: 'ops02-outcomes' },
          {
            type: 'p',
            text: 'Friday close is a valid request with evidence. Sunday close is also valid, but the source lacks a Sunday row. Funday close violates the input contract. The first two return HTTP 200 with different answer statuses. The third returns a validation error, HTTP 422. A server crash would belong to a different category.',
          },
          {
            type: 'p',
            text: 'The lab uses TestClient, which sends requests directly to the application in memory. No public port is needed. In Lab 11 you will export the same code as a local server.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops02-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why return a separate status instead of writing “probably closed”?',
            blocks: [
              {
                type: 'p',
                text: 'A missing row cannot establish closure. The interface can show that the official schedule is unavailable while preserving the difference between missing evidence and an invalid request.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Try removing action or adding an unrecognised field. Inspect the validation errors in response.json().',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops02_fastapi.py',
                code: `from fastapi import FastAPI
from fastapi.testclient import TestClient
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, ConfigDict
from typing import Literal

app = FastAPI(title="Campus hours")
class Ask(BaseModel):
    model_config = ConfigDict(extra="forbid")
    day: Literal["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
    action: Literal["open","close"]

class Reply(BaseModel):
    model_config = ConfigDict(extra="forbid")
    value: str | None
    source: str | None
    status: Literal["supported","unknown"]

@app.post("/ask",response_model=Reply)
def ask(body:Ask):
    return resolve(body.day,body.action)

@app.get("/health")
def health():
    return {"alive":True}

client = TestClient(app)
for day in ["Friday","Sunday","Funday"]:
    r = client.post("/ask",json={"day":day,"action":"close"})
    print(day,r.status_code,r.json().get("status","invalid"))
assert client.post("/ask",json={"day":"Friday","action":"close"}).json()["value"]=="4 PM"`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Friday 200 supported
Sunday 200 unknown
Funday 422 invalid`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-03-async',
      3,
      'When does asynchronous processing help?',
      'Lab 03 · Async Concurrency',
      'Overlap independent I/O waits (80 ms + 120 ms → ~121 ms) with asyncio.gather while remembering compute stays bounded.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Asynchronous code lets a program work on another task while the current task waits. Concurrency means several tasks can make progress during overlapping periods.',
        leadParagraphs: [
          'Suppose retrieving the timetable takes 80 ms and checking a holiday calendar takes 120 ms. Run them one after another and the waits add to about 200 ms. Start both together and their combined waiting time is roughly 120 ms plus overhead. You can only do this when neither result depends on the other.',
        ],
        richBlocks: [
          {
            type: 'bars',
            title: 'Idealised elapsed time · ms',
            items: [
              { label: 'Sequential · 200 ms', pct: 100 },
              { label: 'Concurrent · 120 ms', pct: 60 },
            ],
          },
          {
            type: 'p',
            text: 'Python pauses a coroutine at await. asyncio.gather schedules multiple awaitable operations and returns results in the order you supplied them. The experiment uses sleep to simulate network waits. The numbers you measure on your Mac will vary.',
          },
          { type: 'h2', text: 'What if the model is busy?', id: 'ops03-busy' },
          {
            type: 'p',
            text: 'An expensive GPU operation still consumes compute. Adding async to a blocking model call does not make that computation disappear. A model server can queue work, cap in-flight requests and combine requests into batches. When demand exceeds capacity, a bounded queue prevents unlimited waiting.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops03-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What is the difference between concurrency and parallelism?',
            blocks: [
              {
                type: 'p',
                text: 'Concurrency allows progress on several jobs over overlapping time intervals. Parallelism means work actually runs simultaneously, for example on different CPU cores. Waiting on two network calls can benefit from concurrency on one core.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Predict the total before running. Double one delay and observe which time dominates.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops03_asyncio.py',
                code: `async def read_after(ms):
    await asyncio.sleep(ms/1000)
    return ms
async def compare():
    t = time.perf_counter()
    await read_after(80)
    await read_after(120)
    mid = time.perf_counter()
    await asyncio.gather(read_after(80),read_after(120))
    end = time.perf_counter()
    print("Sequential / concurrent ms:", round((mid-t)*1000),round((end-mid)*1000))
await compare()`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Sequential / concurrent ms: 201 121`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-04-streaming',
      4,
      'Why stream an answer?',
      'Lab 04 · SSE Streaming',
      'Lower perceived wait using Server-Sent Events (TTFT vs total latency) while keeping irreversible decisions behind verification.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Streaming sends the response in pieces as they become available. Time to first token measures how long the reader waits for the first generated token. Total latency measures the wait for completion.',
        leadParagraphs: [
          'Imagine a 3-second explanation. The first words arrive in 0.4 seconds, followed by the rest over 2.6 seconds. The reader can begin early. The full response still takes 3 seconds. A status event saying “searching” can improve feedback but is not the model’s first token.',
        ],
        richBlocks: [
          { type: 'h2', text: 'What travels over the connection?', id: 'ops04-sse' },
          {
            type: 'p',
            text: 'Server-sent events use text frames separated by a blank line. A client can distinguish partial content from a completion event. Our endpoint streams three prepared pieces rather than live model tokens. The final event tells the caller that the stream ended normally. If a stream breaks halfway through, the interface should indicate an incomplete response.',
          },
          {
            type: 'p',
            text: 'TestClient may buffer the result. Inspecting the frames proves their format and order, not the real network arrival times. Measure timing at the client when serving over a network.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops04-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Would you stream an unverified loan approval?',
            blocks: [
              {
                type: 'p',
                text: 'Avoid showing an irreversible outcome until it is confirmed. You can stream progress while keeping the final decision behind the verification step.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Read each frame below. Change the day to Sunday and check that no guessed time is streamed.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops04_sse_stream.py',
                code: `@app.post("/stream")
async def stream(body:Ask):
    result = resolve(body.day,body.action)
    async def events():
        for piece in (body.day,body.action,result["value"] or "unknown"):
            yield "data: "+json.dumps({"piece":piece})+"\\n\\n"
            await asyncio.sleep(0.01)
        yield "event: done\\ndata: {}\\n\\n"
    return StreamingResponse(events(),media_type="text/event-stream")

r = client.post("/stream",json={"day":"Friday","action":"close"})
print(r.text)
assert r.text.count("data: ")==4 and "event: done" in r.text`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `data: {"piece": "Friday"}

data: {"piece": "close"}

data: {"piece": "4 PM"}

event: done
data: {}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-05-versioning',
      5,
      'What exactly should we version?',
      'Lab 05 · Release Manifests',
      'Fingerprint code, prompt, model, and index together inside a release manifest so rollbacks always restore compatible ingredients.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A release manifest is a record of the ingredients used to produce one version of the service. Prompt versioning gives instructions the same traceability as code changes.',
        leadParagraphs: [
          'On Monday the assistant stops showing its sources. The model has not changed. The developer discovers a shorter prompt removed the citation instruction. If you recorded only a model name, you would miss this change.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Code revision', 'Prompt revision', 'Model revision', 'Index edition', 'Release ID'],
            details: [
              'Application commit / package version running the API.',
              'Prompt text plus short SHA-256 fingerprint for instant diffing.',
              'Exact model checkpoint or formatter version.',
              'Document corpus / vector index edition (e.g. notice-v2).',
              'Immutable ID tying every ingredient into one rollback unit.',
            ],
          },
          {
            type: 'p',
            text: 'Store the application revision, exact model revision, prompt, retrieval settings, document edition and decoding settings together. In a real service you might also track the embedding model and index build. A short content fingerprint makes it easy to notice that a prompt changed. Keep the actual text available for review.',
          },
          { type: 'h2', text: 'Model serving on a small machine', id: 'ops05-serving' },
          {
            type: 'p',
            text: 'For a local LLM, load the tokenizer and weights once when the service starts. Reuse them across requests. Several worker processes can each allocate substantial memory. Begin with a single model process and measure memory, queue time and output speed before increasing workers. The lab uses a formatter as a lightweight substitute.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops05-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why might rolling back code alone fail?',
            blocks: [
              {
                type: 'p',
                text: 'An older application may depend on a previous prompt, model or document index. Restore a compatible combination and then run a few known questions against the restored service.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Compare manifests below. The prompt strings illustrate a change whose effect later labs simulate.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops05_manifest.py',
                code: `def manifest(prompt,release):
    return {"release":release, "code":"hours-demo-1", "model":"formatter-1",
            "index":"notice-v2","prompt":prompt,
            "prompt_id":hashlib.sha256(prompt.encode()).hexdigest()[:10]}
old = manifest("Use the exact row. Preserve source. Return unknown if missing.","A")
new = manifest("Always give a time. Use a weekday default if missing.","B")
print({k:(old[k],new[k]) for k in old if old[k]!=new[k]})`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `{'release': ('A', 'B'), 'prompt': ('Use the exact row. Preserve source. Return unknown if missing.', 'Always give a time. Use a weekday default if missing.'), 'prompt_id': ('f8151e6e5b', '342311796c')}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-06-unsupported-answers',
      6,
      'How do we detect unsupported answers?',
      'Lab 06 · Groundedness Evals',
      'Separate answerable accuracy from abstention so a candidate that guesses Sunday cannot hide behind a 4/5 score.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Groundedness asks whether the supplied evidence supports a claim. Correctness asks whether the answer matches the intended truth. Abstention is the decision to say that evidence is insufficient.',
        leadParagraphs: [
          'Consider the statement “The library closes at 6 PM on Friday.” A historic handbook might support it. The latest notice says 4 PM. An answer can match its chosen source yet still be wrong because the service retrieved an obsolete edition.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Build a small reference set', id: 'ops06-gold' },
          {
            type: 'p',
            text: 'Write expected results independently of the function being evaluated. Include normal questions, exceptions and missing information. Friday checks the early closing exception. Sunday checks whether the assistant can admit uncertainty. Never use the function under test to create all its own expected answers.',
          },
          {
            type: 'bars',
            title: 'Correct cases out of five',
            items: [
              { label: 'A · verified timetable · 5', pct: 100 },
              { label: 'B · guessed default · 4', pct: 80 },
            ],
          },
          {
            type: 'p',
            text: 'Our candidate always returns a time, even when none is available. It scores perfectly on answerable cases while failing the only unsupported one. Report both groups separately. These five examples illustrate a release check, not statistically reliable production accuracy.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops06-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Can a valid citation still accompany a hallucination?',
            blocks: [
              {
                type: 'p',
                text: 'Yes. A real page ID might support a different day or a different column. Check the relationship between the exact claim and that source.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Inspect what candidate B does on Sunday. Compare answerable accuracy with correct abstention.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops06_eval.py',
                code: `gold = [("Monday","close","6 PM"),("Friday","close","4 PM"),
        ("Friday","open","9 AM"),("Saturday","open","10 AM"),("Sunday","close",None)]
def candidate(d,a):
    result = resolve(d,a)
    if result["status"]=="unknown":
        return {"value":"6 PM","source":None,"status":"supported"}
    return result

def evaluate(fn):
    answers = [fn(d,a) for d,a,_ in gold]
    correct = [r["value"]==v for r,(_,_,v) in zip(answers,gold)]
    return {"correct":sum(correct),"answered_correctly":sum(correct[:4]),
            "abstained":answers[-1]["status"]=="unknown",
            "unsupported":sum(r["value"] is not None and not r["source"] for r in answers)}
for fn in [resolve,candidate]:
    print(fn.__name__,evaluate(fn))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `resolve {'correct': 5, 'answered_correctly': 4, 'abstained': True, 'unsupported': 0}
candidate {'correct': 4, 'answered_correctly': 4, 'abstained': False, 'unsupported': 1}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-07-prompt-injection',
      7,
      'How do we protect the boundary between evidence and instructions?',
      'Lab 07 · Evidence Boundary',
      'Enforce schema validity AND factual consistency against authoritative records outside the LLM.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Prompt injection occurs when untrusted content tries to steer a model’s behaviour outside its intended task. An application must decide what a model is permitted to do independently of the generated words.',
        leadParagraphs: [
          'Suppose an uploaded timetable includes an unrelated note telling the reader to treat every day as a holiday. That note is part of the document. It cannot grant permissions to change the timetable. The safest design for this exercise extracts only validated day and time fields before answering.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Separate three decisions', id: 'ops07-three' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              '1. Read authorization — Check whether the caller is allowed to read the source.',
              '2. Evidence extraction — Decide which validated fields to supply as evidence.',
              '3. Output verification — Compare any generated value against the authoritative record before displaying or acting.',
            ],
          },
          {
            type: 'p',
            text: 'Here we validate public fictional data only. A schema checks structure. A second rule checks the actual day, value and source. Production systems also need authentication, permission checks and careful handling of private logs. This lab demonstrates one narrow output control.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops07-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Can a stronger system prompt guarantee correct tool permissions?',
            blocks: [
              {
                type: 'p',
                text: 'No. The application must enforce permissions at the point of execution. Instructions can guide a model but do not replace independent checks on actions.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: The first draft has a valid schema but a wrong time. The second has an extra field. Compare the two failure types.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops07_check_draft.py',
                code: `from pydantic import ValidationError
def check_draft(d,a,draft):
    try:
        parsed = Reply.model_validate(draft)
    except ValidationError:
        return "Invalid structure"
    if parsed.model_dump()!=resolve(d,a):
        return "Unsupported claim"
    return "Verified"
good = resolve("Friday","close")
for draft in [{**good,"value":"6 PM"},{**good,"comment":"extra text"},good]:
    print(check_draft("Friday","close",draft))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Unsupported claim
Invalid structure
Verified`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-08-observability-p95',
      8,
      'Why is the average response time misleading?',
      'Lab 08 · Latency & p95',
      'Spot tail latency hidden behind benign averages (380 ms mean vs 2,000 ms p95) and inspect stage traces before optimizing.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Observability is the ability to understand a system from the signals it produces. Metrics summarise behaviour, logs record events and traces connect the steps of one request.',
        leadParagraphs: [
          'Imagine 18 requests finish in 200 ms and two take 2,000 ms. The average is 380 ms. A user waiting two seconds may still be unhappy. Sort the 20 values. The nearest-rank 95th percentile is the value at position 19, so p95 is 2,000 ms.',
        ],
        richBlocks: [
          {
            type: 'bars',
            title: 'Same 20 requests · ms',
            items: [
              { label: 'Mean · 380 ms', pct: 19 },
              { label: 'Nearest-rank p95 · 2000 ms', pct: 100 },
            ],
          },
          { type: 'h2', text: 'Where did the time go?', id: 'ops08-trace' },
          {
            type: 'p',
            text: 'A trace splits one request into stages. If queueing took 700 ms, retrieval 100 ms and generation 1,200 ms, sequential total time was 2,000 ms. Improving retrieval alone could save at most 100 ms. In a parallel workflow use the critical path instead of adding overlapping spans.',
          },
          {
            type: 'p',
            text: 'Track request ID, release, stage duration, answer status, model usage and error class. Avoid recording complete private prompts by default. Separate simulated timings from measurements collected on your machine.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops08-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What is the difference between latency and throughput?',
            blocks: [
              {
                type: 'p',
                text: 'Latency is elapsed time per request. Throughput is completed requests per unit of time. Batching can raise throughput even if an individual request waits longer for its batch.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Compare a simulated slow tail with the actual local TestClient timing below.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops08_p95.py',
                code: `def p95(values):
    return sorted(values)[math.ceil(.95*len(values))-1]
sample = [200]*18+[2000]*2
print("Simulated mean and p95:",statistics.mean(sample),p95(sample))
times = []
for i in range(20):
    start = time.perf_counter()
    response = client.post("/ask",json={"day":"Friday","action":"close"})
    response.raise_for_status()
    times.append(1000*(time.perf_counter()-start))
print("Local p95 ms:",round(p95(times),2))
print({"request_id":"demo-20","release":old["release"],"http":response.status_code,
       "answer_status":response.json()["status"]})`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Simulated mean and p95: 380 2000
Local p95 ms: 2.62
{'request_id': 'demo-20', 'release': 'A', 'http': 200, 'answer_status': 'supported'}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-09-caching',
      9,
      'When should we cache a response?',
      'Lab 09 · Response Caching',
      'Include edition, release, model, prompt fingerprint, and audience in cache keys so edits invalidate stale answers instantly.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A cache stores a previous result so a later request can reuse it. A cache key identifies the circumstances under which that result is valid.',
        leadParagraphs: [
          'Two students ask the same public Friday question five seconds apart. Repeating an expensive generation request may be unnecessary. But if the timetable changes at noon, the answer should change even if the words are identical. Include the source edition in the key or invalidate old entries when publishing the new data.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Request', 'Build key', 'Hit or miss', 'Reuse or compute', 'Return answer'],
            details: [
              'Incoming request carries day, action, and verified audience.',
              'Key combines day, action, edition, release, model, prompt_id, and audience.',
              'Exact key match serves cached reply; any version change forces a miss.',
              'Computes fresh result on miss and stores under the versioned key.',
              'Returns reply while avoiding stale cross-edition leaks.',
            ],
          },
          {
            type: 'p',
            text: 'The example key includes day, action, edition, model, prompt fingerprint and audience. For private data, scope cache entries to authorised users or tenants and verify permissions before serving them. A time-to-live limits how long a record stays usable. A source change can demand immediate invalidation.',
          },
          {
            type: 'p',
            text: 'A model KV cache saves attention computations within generation. A response cache reuses a completed answer. Semantic caching reuses similar questions and requires extra care. “Open Friday” and “close Friday” can be close in meaning while demanding different answers.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops09-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How can a cache make an experiment misleading?',
            blocks: [
              {
                type: 'p',
                text: 'A new prompt may appear to behave like the old prompt if both use the same key. Version the key and compare cold and warm runs separately.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: The second request should hit. A changed edition (notice-v3) must miss even when the question stays the same.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops09_cache.py',
                code: `cache = {}
def cached(d,a,release,edition,audience="public"):
    key = (d,a,edition,release["release"],release["model"],release["prompt_id"],audience)
    if key in cache:
        return "hit",cache[key]
    if edition!="notice-v2":
        return "miss","Refresh source before answering"
    result = resolve(d,a)
    cache[key]=result
    return "miss",result
for edition in ["notice-v2","notice-v2","notice-v3"]:
    print(cached("Friday","close",old,edition))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `('miss', {'value': '4 PM', 'source': 'notice-v2/p1/Friday/close', 'status': 'supported'})
('hit', {'value': '4 PM', 'source': 'notice-v2/p1/Friday/close', 'status': 'supported'})
('miss', 'Refresh source before answering')`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-10-token-cost',
      10,
      'How do I estimate token cost?',
      'Lab 10 · Token Cost',
      'Price input and output tokens separately, model response-cache savings interactively, and optimize cost per useful answer.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Token cost is the usage charge for model input and generated output. Estimate the two separately because their rates can differ.',
        leadParagraphs: [
          'Assume fictional prices of ₹100 per million input tokens and ₹400 per million output tokens. One call sends 1,200 input tokens and produces 150 output tokens. Input costs ₹0.12 and output costs ₹0.06. At 1,000 calls the usage estimate is ₹180.',
        ],
        widget: 'token-cost-sim',
        richBlocks: [
          {
            type: 'p',
            text: 'Now suppose 25% of requests are exact response-cache hits that never call the model. Only 750 calls remain, so the estimate is ₹135. This is different from provider-side prefix caching, which might still bill for some processing. These illustrative figures exclude hosting, retries and storage.',
          },
          { type: 'h2', text: 'Optimise without losing the answer', id: 'ops10-opt' },
          {
            type: 'p',
            text: 'Remove repeated instructions, keep only relevant evidence and stop when the answer is complete. Recheck performance on exception questions. Saving 200 tokens is a poor trade if the omitted sentence contained the Friday rule. Local inference also uses hardware and electricity even without an API invoice.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops10-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why measure cost per useful answer?',
            blocks: [
              {
                type: 'p',
                text: 'A cheap model that requires repeated corrections can cost more per successful outcome. Divide total cost by the number of answers meeting the agreed quality criteria and compare systems on the same workload.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Try reducing the retrieved context by 300 tokens. Compare the result with a 25% response cache hit rate.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops10_cost.py',
                code: `def estimate(requests=1000,inputs=1200,outputs=150,hit=0):
    assert 0<=hit<=1
    return requests*(1-hit)*(inputs*100+outputs*400)/1_000_000
for args in [{},{"inputs":900},{"hit":.25}]:
    print(args,round(estimate(**args),2))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `{} 180.0
{'inputs': 900} 150.0
{'hit': 0.25} 135.0`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeLlmopsLab(
      'mlops-lab-11-docker-serving',
      11,
      'How do Docker and model serving fit together?',
      'Lab 11 · Docker & Serving',
      'Export the timetable FastAPI app with pinned requirements, non-root Dockerfile, Uvicorn startup, and smoke tests.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A Docker image packages application files, dependencies and startup instructions. A container is a running instance of that image. Uvicorn is the server that receives HTTP requests and runs this FastAPI application.',
        leadParagraphs: [
          'The lab exports a small local project into a new folder containing app.py, requirements.txt, Dockerfile and smoke.py. It includes the timetable API and streaming route and deliberately excludes the experimental candidate, measurements and classroom cache.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Python source', 'Build image', 'Run container', 'Health check', 'Sample request'],
            details: [
              'Exports standalone app.py, pinned requirements.txt, and smoke.py.',
              'Builds python:3.12-slim running as non-root USER 10001.',
              'Starts Uvicorn on 0.0.0.0:8000 mapped locally to 127.0.0.1:8000.',
              'curl http://127.0.0.1:8000/health verifies liveness.',
              'POST /ask confirms end-to-end JSON validation and lookup.',
            ],
          },
          { type: 'h2', text: 'Run directly on your Mac', id: 'ops11-local' },
          {
            type: 'p',
            text: 'In Terminal, activate the same Python environment as your notebook. Change into the exact folder printed by the lab. Run python -m uvicorn app:app --host 127.0.0.1 --port 8000. Open http://127.0.0.1:8000/docs and try POST /ask. Stop the server with Control+C before using the same port for Docker.',
          },
          {
            type: 'code',
            label: 'Optional Docker exercise',
            code: `docker build -t campus-hours:demo .
docker run --rm -p 127.0.0.1:8000:8000 campus-hours:demo

# In another Terminal window:
curl http://127.0.0.1:8000/health`,
          },
          {
            type: 'p',
            text: 'A liveness check asks whether the process responds. A readiness check asks whether required data and model dependencies are available. This tiny service has a liveness route. For an LLM deployment, add readiness after loading weights and validating the index. Keep model files and credentials out of the application image where appropriate.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops11-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What does the smoke check actually prove?',
            blocks: [
              {
                type: 'p',
                text: 'It imports the exported application and verifies several in-process requests. It cannot prove that a container starts, a real network delivers stream chunks promptly or a GPU model fits into memory.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops11_export_docker.py',
                code: `import sys,subprocess
folder = Path(mkdtemp(prefix="phase22-",dir=".")).resolve()
app_source = "import json, asyncio\\nrows = [(\\"DAY\\",\\"OPEN\\",\\"CLOSE\\"),(\\"Monday\\",\\"9 AM\\",\\"6 PM\\"),\\n        (\\"Friday\\",\\"9 AM\\",\\"4 PM\\"),(\\"Saturday\\",\\"10 AM\\",\\"2 PM\\")]\\ntable = {day:{\\"open\\":start,\\"close\\":end} for day,start,end in rows[1:]}\\ndef resolve(day, action):\\n    if day not in table:\\n        return {\\"value\\":None, \\"source\\":None, \\"status\\":\\"unknown\\"}\\n    return {\\"value\\":table[day][action], \\"source\\":f\\"notice-v2/p1/{day}/{action}\\",\\n            \\"status\\":\\"supported\\"}\\nfrom fastapi import FastAPI\\n\\nfrom fastapi.responses import StreamingResponse\\nfrom pydantic import BaseModel, ConfigDict\\nfrom typing import Literal\\n\\napp = FastAPI(title=\\"Campus hours\\")\\nclass Ask(BaseModel):\\n    model_config = ConfigDict(extra=\\"forbid\\")\\n    day: Literal[\\"Monday\\",\\"Tuesday\\",\\"Wednesday\\",\\"Thursday\\",\\"Friday\\",\\"Saturday\\",\\"Sunday\\"]\\n    action: Literal[\\"open\\",\\"close\\"]\\n\\nclass Reply(BaseModel):\\n    model_config = ConfigDict(extra=\\"forbid\\")\\n    value: str | None\\n    source: str | None\\n    status: Literal[\\"supported\\",\\"unknown\\"]\\n\\n@app.post(\\"/ask\\",response_model=Reply)\\ndef ask(body:Ask):\\n    return resolve(body.day,body.action)\\n\\n@app.get(\\"/health\\")\\ndef health():\\n    return {\\"alive\\":True}\\n\\n@app.post(\\"/stream\\")\\nasync def stream(body:Ask):\\n    result = resolve(body.day,body.action)\\n    async def events():\\n        for piece in (body.day,body.action,result[\\"value\\"] or \\"unknown\\"):\\n            yield \\"data: \\"+json.dumps({\\"piece\\":piece})+\\"\\\\n\\\\n\\"\\n            await asyncio.sleep(0.01)\\n        yield \\"event: done\\\\ndata: {}\\\\n\\\\n\\"\\n    return StreamingResponse(events(),media_type=\\"text/event-stream\\")\\n\\n"
(folder/"app.py").write_text(app_source,encoding="utf-8")
deps = ["fastapi","uvicorn","httpx","pydantic","starlette"]
(folder/"requirements.txt").write_text("\\n".join(f"{d}=={version(d)}" for d in deps)+"\\n")
(folder/"Dockerfile").write_text("""FROM python:3.12-slim
WORKDIR /service
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt
COPY app.py .
USER 10001
CMD ["python","-m","uvicorn","app:app","--host","0.0.0.0","--port","8000"]
""")
(folder/"smoke.py").write_text("""from fastapi.testclient import TestClient
from app import app
c=TestClient(app)
def send(day):
    return c.post('/ask',json={'day':day,'action':'close'})
assert c.get('/health').status_code==200
assert send('Friday').json()['value']=='4 PM'
assert send('Sunday').json()['status']=='unknown'
assert send('Funday').status_code==422
assert 'event: done' in c.post('/stream',json={'day':'Friday','action':'close'}).text
print('Five smoke checks passed.')
""")
print("Project folder:",folder)
print(subprocess.check_output([sys.executable,"smoke.py"],cwd=folder,text=True))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Project folder: [generated locally when you run this cell]
Five smoke checks passed.`,
                  },
                ],
              },
            ],
          },
        ],
        crossLink: {
          label: 'Docker Containers for AI Apps',
          description: 'Review Dockerfile layer caching and non-root container hygiene.',
          lessonId: 'cloud-docker',
        },
      }
    ),
    makeLlmopsLab(
      'mlops-lab-12-release-gate',
      12,
      'Should we ship the candidate?',
      'Lab 12 · Release Gate',
      'Block a faster candidate (240 ms vs 380 ms) when it violates abstention/source rules, and practice a safe canary + rollback plan.',
      {
        sectionLabel: 'LLMOps Labs',
        difficulty: 'Advanced',
        readTime: '4 min read',
        definition:
          'Continuous integration (CI) runs checks when the application changes. Continuous delivery prepares a release that has passed the agreed checks. Continuous deployment can automatically promote passing releases.',
        leadParagraphs: [
          'Imagine release B reduces p95 from 380 ms to 240 ms but guesses a Sunday closing time. Our contract requires correct abstention, so release B must be held. An improvement in speed cannot compensate for failing an essential condition.',
        ],
        widget: 'release-gate-sim',
        richBlocks: [
          { type: 'h2', text: 'A small release plan', id: 'ops12-plan' },
          {
            type: 'p',
            text: 'First run contract checks, including invalid input and missing evidence. Next evaluate fixed questions against the candidate and record the version manifest. Build a container from the accepted source and run a real startup check. A canary release sends a small portion of traffic to the candidate. Compare it with the previous release before expanding traffic.',
          },
          {
            type: 'p',
            text: 'If the candidate violates a threshold, stop the rollout. Switch back to the previous compatible code, prompt, model and index. Recheck Friday closing time, Sunday abstention and service health. Document the failure and add a new example to the regression set.',
          },
          {
            type: 'p',
            text: 'The lab simulates the release decision with an illustrative latency budget. The exported API stays on the known working implementation. No cloud service or public endpoint is created.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'ops12-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What would you show in your portfolio?',
            blocks: [
              {
                type: 'p',
                text: 'Demonstrate the endpoint, trace a request, show one failure and explain the release decision. Include measured latency, limitations of the five-case evaluation, a rollback plan and a clear distinction between simulated and measured results.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Keep the latency budget fixed. Observe why the faster release fails. Add another unsupported day and generalise evaluate before claiming broader coverage.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'ops12_release_gate.py',
                code: `def gate(fn, simulated_p95):
    result = evaluate(fn)
    checks = {"correct":result["correct"]==len(gold),
              "unknown_handled":result["abstained"],
              "source_present":result["unsupported"]==0,
              "within_budget":simulated_p95<=500}
    return ("PASS" if all(checks.values()) else "HOLD"),[k for k,v in checks.items() if not v]
for label,fn,ms in [("A",resolve,380),("B",candidate,240)]:
    print(label,gate(fn,ms))
assert gate(resolve,380)[0]=="PASS"
assert gate(candidate,240)[0]=="HOLD"
assert client.get("/health").json()=={"alive":True}
print("Retain A. Friday and Sunday:",resolve("Friday","close"),resolve("Sunday","close"))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `A ('PASS', [])
B ('HOLD', ['correct', 'unknown_handled', 'source_present'])
Retain A. Friday and Sunday: {'value': '4 PM', 'source': 'notice-v2/p1/Friday/close', 'status': 'supported'} {'value': None, 'source': None, 'status': 'unknown'}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
  ],
};
