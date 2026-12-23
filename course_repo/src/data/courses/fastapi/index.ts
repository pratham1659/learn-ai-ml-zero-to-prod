import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';
import { genaiModule06 } from '../genai/06_langchain_lcel';

const langServeLesson = genaiModule06.lessons.find((l) => l.id === 'genai-m6-l2-langserve')!;

const EMPTY_CODE = { filename: 'app.py', snippet: '' };

function makeFastApiLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'fastapi-core',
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
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const FASTAPI_MODULES: Module[] = [
  {
    id: 'fastapi-core',
    order: 1,
    title: 'FastAPI & REST APIs',
    shortTitle: 'FastAPI & REST',
    description: 'Build fast, typed async REST APIs for AI services with FastAPI, Pydantic validation, dependency injection, SSE streaming, and OpenAPI docs.',
    tone: 'mint',
    lessons: [
      makeFastApiLesson('fastapi-intro-routing', 1, 'How does FastAPI work for AI services?', 'FastAPI Basics', 'Turn typed Python functions into high-performance async HTTP endpoints with auto-generated OpenAPI docs.', {
        sectionLabel: 'FastAPI',
        difficulty: 'Beginner',
        readTime: '2 min read',
        leadParagraphs: ['Think of FastAPI as airport passport control wired directly to an express gate: every incoming JSON payload gets checked against a Pydantic schema before your LLM or database handler ever runs.'],
        diagram: {
          caption: 'Invalid payloads fail fast with 422 before spending a single LLM token.',
          steps: [
            { id: 'req', label: 'HTTP Request', sublabel: 'POST /ask', detail: 'Client sends JSON body, auth header, and query params.', tone: 'stone' },
            { id: 'val', label: 'Pydantic Gate', sublabel: '422 on bad types', detail: 'Validates fields, types, and bounds automatically.', tone: 'amber' },
            { id: 'dep', label: 'Depends() Auth', sublabel: 'verify user/tenant', detail: 'Injects authenticated user scope, DB session, or rate limiter.', tone: 'sky' },
            { id: 'res', label: 'Async Handler', sublabel: 'JSON / SSE stream', detail: 'Calls LLM/RAG concurrently and returns typed response.', tone: 'sage' },
          ],
        },
        code: {
          filename: 'main.py',
          snippet: `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class AskRequest(BaseModel):
    question: str
    top_k: int = 5

@app.post("/ask")
async def ask(req: AskRequest) -> dict[str, str]:
    return {"status": "ok", "question": req.question}`,
          note: 'Visit /docs automatically for interactive Swagger UI generated from your type hints.',
        },
        docLinks: [
          { source: 'Reference', label: 'FastAPI Official Docs', url: 'https://fastapi.tiangolo.com/' },
          { source: 'Reference', label: 'Pydantic v2 Docs', url: 'https://docs.pydantic.dev/latest/' },
        ],
      }),
      makeFastApiLesson('fastapi-rest-apis', 2, 'REST API design & HTTP status codes', 'REST APIs', 'Design predictable resource URLs, idempotent methods, and accurate status codes across your backend.', {
        sectionLabel: 'REST APIs',
        difficulty: 'Beginner',
        readTime: '2 min read',
        leadParagraphs: ['REST uses standard HTTP verbs and status codes so clients, API gateways, and retries all agree on what succeeded or failed without reading custom prose.'],
        table: {
          headers: ['Method / Code', 'Meaning', 'Retry Safe?'],
          rows: [
            ['GET / PUT / DELETE', 'Read / replace / remove resource', 'Yes (idempotent by design)'],
            ['POST', 'Create job or run inference', 'Only with idempotency key'],
            ['200 / 201 / 202', 'OK / Created / Queued async job', 'No retry needed'],
            ['400 / 401 / 403 / 422', 'Bad input / Auth / Forbidden / Schema error', 'No — fix request or auth'],
            ['429 / 503', 'Rate limited / Temporary overload', 'Yes — backoff + jitter'],
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'MDN — HTTP Status Codes', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status' },
        ],
      }),
      makeFastApiLesson('fastapi-async-streaming', 3, 'Async endpoints & SSE token streaming', 'Async & Streaming', 'Serve LLM tokens live over Server-Sent Events (SSE) while keeping event-loop concurrency non-blocking.', {
        sectionLabel: 'FastAPI',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: ['Return tokens as soon as the model decodes them via `StreamingResponse` (`text/event-stream`) so users see output immediately instead of waiting on a blank spinner.'],
        checklist: [
          { label: 'Non-blocking I/O', body: 'Use httpx.AsyncClient and async SDK clients—never blocking requests.get().' },
          { label: 'Timeouts & cancellation', body: 'Propagate request disconnects to stop paying for abandoned LLM generations.' },
          { label: 'Health checks', body: 'Expose /healthz for container readiness probes separate from slow LLM checks.' },
        ],
        docLinks: [
          { source: 'Reference', label: 'FastAPI — StreamingResponse', url: 'https://fastapi.tiangolo.com/advanced/custom-response/#streamingresponse' },
        ],
      }),
      makeFastApiLesson('fastapi-deps-testing', 4, 'Dependency injection, auth & API testing', 'Auth & Testing', 'Inject scoped auth, DB pools, and config via Depends()—and swap mocks cleanly in pytest.', {
        sectionLabel: 'FastAPI',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: ['`Depends()` keeps route handlers crisp and makes testing easy by letting tests override real LLM or database clients with fast deterministic fakes.'],
        diagram: {
          caption: 'Never trust client-sent tenant IDs—always derive identity inside an auth dependency.',
          steps: [
            { id: 'tok', label: 'Bearer token', sublabel: 'Authorization hdr', detail: 'Incoming JWT or API key validated before handler execution.', tone: 'stone' },
            { id: 'inj', label: 'Depends(get_user)', sublabel: 'scoped context', detail: 'Passes verified user_id and tenant_id cleanly into routes.', tone: 'sky' },
            { id: 'tst', label: 'dependency_overrides', sublabel: 'pytest TestClient', detail: 'Replaces external LLMs/DBs in CI without live API spend.', tone: 'sage' },
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'FastAPI — Testing Docs', url: 'https://fastapi.tiangolo.com/tutorial/testing/' },
        ],
      }),
      { ...langServeLesson, moduleId: 'fastapi-core', order: 5 },
    ],
  },
];
