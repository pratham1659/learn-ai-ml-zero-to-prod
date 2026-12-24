import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';
import { cloudLocalAwsLabsModule } from './local_aws_labs';

const EMPTY_CODE = { filename: 'Dockerfile', snippet: '' };

function makeCloudLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'cloud-docker-basics',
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

export const CLOUD_CONTAINERS_MODULES: Module[] = [
  {
    id: 'cloud-docker-basics',
    order: 1,
    title: 'Docker, Queues & Cloud Basics',
    shortTitle: 'Docker, Queues & Cloud',
    description: 'Package AI APIs reproducibly with Docker, offload slow jobs to Redis/Celery queues, and navigate core AWS/GCP primitives and secrets.',
    tone: 'sky',
    lessons: [
      makeCloudLesson('cloud-docker', 1, 'Docker containers for AI apps', 'Docker', 'Bundle exact Python versions, libraries, and startup commands so local dev matches production identically.', {
        sectionLabel: 'Cloud & Containers',
        difficulty: 'Beginner',
        readTime: '2 min read',
        leadParagraphs: ['Docker works like standardized shipping containers: your FastAPI + RAG service runs identically on a laptop, CI runner, or cloud GPU VM with zero “works on my machine” surprises.'],
        diagram: {
          caption: 'Order Dockerfile layers from least-changed (deps) to most-changed (app code) for fast cached rebuilds.',
          steps: [
            { id: 'base', label: 'Slim base image', sublabel: 'python:3.11-slim', detail: 'Starts small to shrink pulls and attack surface.', tone: 'stone' },
            { id: 'deps', label: 'Install deps', sublabel: 'requirements / uv', detail: 'Cached layer—skips reinstalling unless lockfile changes.', tone: 'sky' },
            { id: 'code', label: 'Copy app code', sublabel: '.dockerignore .env', detail: 'Never bake secrets, venvs, or local PDFs into images.', tone: 'amber' },
            { id: 'run', label: 'Run non-root', sublabel: 'uvicorn app:app', detail: 'Starts cleanly with runtime env vars injected by host.', tone: 'sage' },
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'Docker Official Get Started', url: 'https://docs.docker.com/get-started/' },
        ],
      }),
      makeCloudLesson('cloud-redis-celery', 2, 'Redis & Celery task queues', 'Redis / Celery Queues', 'Use Redis for fast caching/broker state and Celery workers to run slow PDF ingestion, embeddings, and eval jobs asynchronously.', {
        sectionLabel: 'Cloud & Containers',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: ['Never make an HTTP user wait 4 minutes while a PDF parses, chunks, and embeds. Push the task to Redis/Celery, return `202 Accepted` with a `job_id`, and let background workers process it safely.'],
        diagram: {
          caption: 'Pair Redis caching/rate limits with Celery workers for clean async AI pipelines.',
          steps: [
            { id: 'api', label: 'FastAPI route', sublabel: 'returns job_id', detail: 'Enqueues task metadata quickly without blocking.', tone: 'stone' },
            { id: 'red', label: 'Redis broker', sublabel: 'queue + cache', detail: 'Holds pending tasks, TTL caches, and token rate counters.', tone: 'amber' },
            { id: 'cel', label: 'Celery worker', sublabel: 'retries + backoff', detail: 'Executes heavy ingestion/embedding jobs out of band.', tone: 'sky' },
            { id: 'res', label: 'Status store', sublabel: 'poll / webhook', detail: 'Reports queued → running → done/failed cleanly.', tone: 'sage' },
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'Redis Docs', url: 'https://redis.io/docs/latest/' },
          { source: 'Reference', label: 'Celery Docs', url: 'https://docs.celeryq.dev/en/stable/' },
        ],
      }),
      makeCloudLesson('cloud-aws-gcp', 3, 'AWS / GCP basics for AI engineers', 'AWS / GCP Basics', 'Map core compute, storage, secrets, logging, and managed DB building blocks across AWS and GCP.', {
        sectionLabel: 'Cloud & Containers',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: ['You don’t need 200 cloud services to ship a solid AI product—five core primitives cover almost every RAG or agent backend.'],
        table: {
          headers: ['Need', 'AWS', 'GCP'],
          rows: [
            ['Containerized API', 'ECS / App Runner / EKS', 'Cloud Run / GKE'],
            ['Raw PDFs & artifacts', 'S3', 'Cloud Storage (GCS)'],
            ['Postgres + pgvector', 'RDS / Aurora Postgres', 'Cloud SQL for Postgres'],
            ['API keys & secrets', 'Secrets Manager / SSM', 'Secret Manager'],
            ['Logs & metrics', 'CloudWatch', 'Cloud Logging & Monitoring'],
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'AWS Docs', url: 'https://docs.aws.amazon.com/' },
          { source: 'Reference', label: 'Google Cloud Docs', url: 'https://cloud.google.com/docs' },
        ],
      }),
      makeCloudLesson('cloud-secrets-cicd', 4, 'Secrets management, GPUs & CI/CD', 'Secrets & CI/CD', 'Inject keys at runtime, gate deploys on typechecks + eval tests, and scale GPU inference only when needed.', {
        sectionLabel: 'Cloud & Containers',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: ['Production reliability comes from boring, repeatable hygiene: rotate API keys via secret managers, automate builds/tests on every PR, and avoid burning idle GPU hours.'],
        checklist: [
          { label: 'Secrets hygiene', body: 'Keep .env local only; inject production keys from Secret Manager / platform env vars.' },
          { label: 'CI/CD gates', body: 'Run lint, typecheck, unit tests, and golden prompt/RAG eval checks before deploy.' },
          { label: 'Cost-aware GPUs', body: 'Use managed LLM APIs for bursty traffic; auto-scale GPU pods to zero when idle.' },
        ],
        docLinks: [
          { source: 'Reference', label: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions' },
        ],
      }),
    ],
  },
  cloudLocalAwsLabsModule,
];
