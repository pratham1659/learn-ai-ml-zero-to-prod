import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'lab.py', snippet: '' };

function makeLocalAwsLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'cloud-local-aws-labs',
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

export const cloudLocalAwsLabsModule: Module = {
  id: 'cloud-local-aws-labs',
  order: 2,
  title: 'Local AWS for AI Engineers',
  shortTitle: 'Local AWS Labs',
  description:
    'Build an event-driven AWS workflow on your Mac (S3, SQS, Lambda handler, DynamoDB, optional Ollama, and Terraform) using Moto or Floci — no AWS account or paid inference needed.',
  tone: 'sky',
  lessons: [
    makeLocalAwsLesson(
      'cloud-aws-lab-00-setup',
      1,
      'Setup and commands',
      'Setup & Commands',
      'Start Moto (baseline) or Floci (Docker Compose) on port 4566 plus optional AWS CLI, official AWS Emulator, Terraform, SAM Local, and Ollama setups.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Beginner',
        readTime: '5 min read',
        definition:
          'Local setup prepares an isolated Python 3.12 environment and an emulator listening on 127.0.0.1:4566 so every S3, SQS, and DynamoDB call stays safely on your Mac.',
        leadParagraphs: [
          'Send a question to a queue, retrieve evidence from storage and save the answer with a citation. Then make the worker fail and check what survives.',
        ],
        callout: {
          kind: 'note',
          title: 'First session · No AWS account needed',
          body: 'Use Python 3.12 on your Mac. Keep all project files together and run inside the folder containing lab.py. The core exercise needs no AWS account, keys, Docker or API subscription. Package installation and optional container/model downloads need internet.',
        },
        richBlocks: [
          { type: 'h2', text: 'Quick start · Moto', id: 'aws-setup-moto' },
          {
            type: 'p',
            text: 'In Terminal 1, open the extracted lab folder and start Moto in server mode. Leave Terminal 1 open.',
          },
          {
            type: 'code',
            label: 'Terminal 1 · Moto Server',
            code: `python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
moto_server -H 127.0.0.1 -p 4566`,
          },
          {
            type: 'p',
            text: 'In Terminal 2, open the same folder, run the lab, execute the unit tests, and open the notebook.',
          },
          {
            type: 'code',
            label: 'Terminal 2 · Run Lab & Tests',
            code: `source .venv/bin/activate
python lab.py
python -m unittest -v test_lab
python -m jupyter lab`,
          },
          {
            type: 'p',
            text: 'Open Local-AWS-Phase-29.ipynb and run in order. Expect page 2 and the exception for reserved books. A null draft is normal in quote mode. The worker uses the same Python handler as SAM. It does not deploy a Lambda or configure a managed queue trigger. Each python lab.py invocation submits one job and polls for its result. Eagerly running multiple workers can create duplicate inference calls.',
          },
          {
            type: 'p',
            text: 'Note — In-memory storage: Stop Jupyter and Moto with Control+C in their respective terminals. This Moto setup stores data in memory. Restarting clears it. Rerun setup after every restart.',
          },
          { type: 'h2', text: 'Alternative A · Floci using Docker Desktop', id: 'aws-setup-floci' },
          {
            type: 'p',
            text: 'Use only one server on port 4566. Stop Moto first, start Docker Desktop, then run Compose.',
          },
          {
            type: 'code',
            label: 'Floci via Docker Compose',
            code: `docker compose up -d
docker compose ps
docker compose logs --tail 30
python lab.py
python -m unittest -v test_lab`,
          },
          {
            type: 'p',
            text: 'The lab only needs S3, SQS and DynamoDB, so this Compose file does not mount the Docker socket. It uses the public floci/floci:latest tag. Record the image digest for reproducible results. Treat this instance as disposable. Remove the exercise container with docker compose down. If your version handles an API differently, note the failed operation and use Moto as the baseline.',
          },
          { type: 'h2', text: 'Optional AWS CLI inspection', id: 'aws-setup-cli' },
          {
            type: 'p',
            text: 'Install AWS CLI v2 first. With Moto or Floci running and resources created, execute the scoped helper script.',
          },
          {
            type: 'code',
            label: 'Local AWS CLI helper',
            code: `sh local-aws.sh`,
          },
          {
            type: 'p',
            text: 'The helper uses temporary dummy credentials, an explicit localhost endpoint and three fixed list operations. Never run bare aws commands expecting them to inherit this helper’s settings. Do not use sam deploy for this local lab.',
          },
          { type: 'h2', text: 'Alternative B · Official AWS Emulator on macOS', id: 'aws-setup-official' },
          {
            type: 'p',
            text: 'This separate compatibility exercise uses HTTPS port 9297. It does not replace the port 4566 backend in lab.py. Follow the official Docker instructions for your architecture, including the Dockerfile and credential directory. After building the official image named aws-emulator, start it and run official.py.',
          },
          {
            type: 'code',
            label: 'Official AWS Emulator (port 9297)',
            code: `mkdir -p "$HOME/.aws/emulator"
docker run --rm --memory=2g --memory-swap=2g -p 127.0.0.1:9297:9297 -e HOME="$HOME" -v "$HOME/.aws/emulator:$HOME/.aws/emulator" aws-emulator -p 9297

# In a second terminal with venv active:
python official.py`,
          },
          {
            type: 'p',
            text: 'The script uses the emulator-created config, emulator_credentials and ca.pem from ~/.aws/emulator/9297. It lists services only, checks the endpoint and does not change your shell profile. A successful listing is not proof of full API support. Stop with Control+C. Do not use the emulator to validate IAM enforcement.',
          },
          { type: 'h2', text: 'Optional Terraform exercise · use Floci on 4566', id: 'aws-setup-tf' },
          {
            type: 'p',
            text: 'Install Terraform and start Floci. This exercise uses separate p29tf names. Its S3 bucket is disposable and force_destroy is enabled — never store real files there. Inspect endpoints, dummy credentials and resource names before applying.',
          },
          {
            type: 'code',
            label: 'Terraform lifecycle (p29tf namespace)',
            code: `terraform -chdir=infra init
terraform -chdir=infra validate
terraform -chdir=infra plan
terraform -chdir=infra apply
python lab.py --terraform
terraform -chdir=infra destroy`,
          },
          {
            type: 'p',
            text: 'Confirm the plan contains only the three local practice resources. Keep Floci running until destroy finishes. The provider download needs internet. Provider versions can probe extra service operations. Do not remove endpoint overrides to work around compatibility errors. If the emulator was reset, recreate its resources before continuing. Keep state files outside public repositories.',
          },
          { type: 'h2', text: 'Optional Lambda runtime exercise (SAM Local)', id: 'aws-setup-sam' },
          {
            type: 'code',
            label: 'SAM Local Invoke',
            code: `AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test AWS_DEFAULT_REGION=us-east-1 AWS_EC2_METADATA_DISABLED=true sam local invoke Retrieve --template template.yaml --event event.json`,
          },
          {
            type: 'p',
            text: 'The container needs the Lambda runtime image. The input already contains passages, so the handler needs no network access. Compare its page and status with python lab.py. The host runs the worker. SAM separately runs the compute step. No actual SQS-to-Lambda binding is created here.',
          },
          { type: 'h2', text: 'Optional Ollama generation', id: 'aws-setup-ollama' },
          {
            type: 'p',
            text: 'Install Ollama for macOS and start its app. For an 8 GB Mac, use a small model and Moto first. Download the model once.',
          },
          {
            type: 'code',
            label: 'Ollama local model',
            code: `ollama pull qwen2.5:0.5b
ollama list
python lab.py --ollama`,
          },
          {
            type: 'p',
            text: 'The model runs on the Mac host. No Ollama container is needed. If the local server is unavailable, fix it before retrying. A failed worker leaves the received message unacknowledged until its visibility window expires. Use fictional text only. A generated draft is unverified. Check it against the citation. The worker configuration applies to every item it polls. Use a fresh queue when switching modes.',
          },
          {
            type: 'p',
            text: 'Warning — Limits and next step: Fictional data only. Never point the local scripts at real AWS. No production deployment, remote IAM testing, or managed model invocation is included.',
          },
        ],
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-01-emulator',
      2,
      'What is an AWS emulator?',
      'Lab 01 · AWS Emulator',
      'Send real HTTP SDK requests to a local process on loopback (Moto, Floci, or official AWS Emulator) to practice storage, queue, and table boundaries safely.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'An emulator is a local program that accepts requests shaped like a cloud service’s API. Your Python program sends a real HTTP request, but a process on your computer handles it.',
        leadParagraphs: [
          'Earlier you built a search assistant. Now imagine ten students ask questions while a local model is busy. If your application stores documents, queues the questions and records answers separately, the browser can come back later with a job ID. This module teaches those boundaries.',
        ],
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Local development choices',
              note: 'Only one backend (Moto or Floci) should listen on port 4566 at a time.',
              highlight: true,
              children: [
                { title: 'Moto · 4566', note: 'Primary hands-on lab • Python only' },
                { title: 'Floci · 4566', note: 'Alternative backend • Docker Compose' },
                { title: 'AWS Emulator · 9297', note: 'Separate HTTPS discovery exercise' },
                { title: 'SAM Local + Ollama', note: 'Optional runtime and generation labs' },
              ],
            },
          },
          { type: 'h2', text: 'Which emulator should I use first?', id: 'aws01-choice' },
          {
            type: 'p',
            text: 'Begin with Moto because the whole local data path runs in Python on your Mac. Try the same operations with Floci under Docker Compose. Explore the official AWS Emulator separately using the SDK probe. It has its own HTTPS certificate and local configuration. Switching a port alone cannot make these different configurations interchangeable.',
          },
          {
            type: 'p',
            text: 'Read the Setup & Commands quick start before running the labs. Only one of Moto and Floci should listen on port 4566. If you already have another development service there, leave it intact and stop this exercise until you have an isolated local instance.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws01-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What does local success actually prove?',
            blocks: [
              {
                type: 'p',
                text: 'It demonstrates the operations you exercised against that emulator. It does not establish real AWS permissions, cost, regional behaviour, service limits or scaling. Track the backend you tested.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Start Moto or Floci first. Confirm that the three SDK clients use loopback. Your existing AWS configuration is not needed.',
          },
        ],
        code: {
          filename: 'lab01_check_endpoints.py',
          label: 'Lab 01 · Verify Loopback',
          snippet: `from pathlib import Path
import json,sys,subprocess
from lab import Lab, EVENT, ENDPOINT, handler, generate
lab=Lab()
for client in [lab.s3,lab.sqs,lab.ddb]:
    print(client.meta.service_model.service_name,client.meta.endpoint_url)
    assert client.meta.endpoint_url==ENDPOINT
print("Local bucket count:",len(lab.s3.list_buckets()["Buckets"]))`,
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-02-docker-compose',
      3,
      'What does Docker Compose add?',
      'Lab 02 · Docker Compose',
      'Declare Floci container port mappings in YAML and keep Ollama running directly on the Mac host for clean loopback networking.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'An image is a packaged application. A container is a running instance of it. Compose describes how to start one or more containers using a YAML file.',
        leadParagraphs: [
          'Think of port 4566 as the front desk. The host side is where your Python application sends the request. The container side is where Floci listens. The mapping 127.0.0.1:4566:4566 publishes that service on your own machine. A container has its own loopback address. Inside a second container, localhost would refer to that second container.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Python on Mac', '127.0.0.1:4566', 'Floci container', 'Emulated services'],
            details: [
              'Runs directly on macOS so it can reach both port 4566 and Ollama port 11434.',
              'Host loopback port mapped safely to 127.0.0.1 only (not exposed externally).',
              'Floci runs inside Docker listening on its container port 4566.',
              'Emulates S3, SQS, and DynamoDB API requests locally.',
            ],
          },
          { type: 'h2', text: 'Why keep Ollama on the Mac?', id: 'aws02-ollama-host' },
          {
            type: 'p',
            text: 'The worker runs directly on your Mac so it can reach the emulator and Ollama through two loopback ports. This removes a source of confusion about Docker networking. It also lets you stop the model when testing storage. With limited memory, run one emulator and one small model at a time.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws02-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why does the Compose file omit a Docker socket mount?',
            blocks: [
              {
                type: 'p',
                text: 'The S3, SQS and DynamoDB exercise does not need to launch nested function containers. The separate SAM CLI exercise runs the handler in Docker when requested.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Read the actual Compose configuration below. Changing this file does not change an already running container until Compose applies it.',
          },
        ],
        code: {
          filename: 'lab02_compose_check.py',
          label: 'Lab 02 · Inspect compose.yaml',
          snippet: `print(Path("compose.yaml").read_text())
assert "127.0.0.1:4566:4566" in Path("compose.yaml").read_text()`,
        },
        crossLink: {
          label: 'Docker Containers for AI Apps',
          description: 'Review Dockerfile layers, .dockerignore, and non-root container startup.',
          lessonId: 'cloud-docker',
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-03-cli-boto3',
      4,
      'How do the CLI and Boto3 know where to send requests?',
      'Lab 03 · CLI & Boto3 Endpoints',
      'Direct SDK and CLI traffic explicitly to port 4566 with dummy credentials and idempotent p29 resource provisioning.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'An endpoint is the destination URL for an API request. Boto3 is the Python SDK used to create clients and make calls. The AWS CLI lets you make many of the same requests in a terminal.',
        leadParagraphs: [
          'When you call list_buckets, Boto3 prepares and signs a request. In this exercise the credentials are test and test, the region is us-east-1 and the destination is explicitly set to port 4566. Dummy values alone do not redirect traffic. Inspect the endpoint as well as the key settings.',
        ],
        richBlocks: [
          {
            type: 'p',
            text: 'The helper shell script runs only three local list operations. Its configuration is limited to the script process. The official emulator exercise uses generated credentials and its own trusted certificate. Keep these profiles separate.',
          },
          { type: 'h2', text: 'Create the three practice resources', id: 'aws03-resources' },
          {
            type: 'p',
            text: 'S3 holds source passages, SQS handles pending work and DynamoDB holds completed results. The Python setup uses p29 names. A second run finds the existing bucket and table and requests the same queue configuration. Terraform uses a distinct p29tf namespace later.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws03-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What does an empty list mean?',
            blocks: [
              {
                type: 'p',
                text: 'An empty response means the service accepted a list request but found no matching resources. A connection error means the client could not contact the service. Do not treat these as the same failure.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Run setup twice below. Inspect the names using SDK calls, then compare with sh local-aws.sh in Terminal.',
          },
        ],
        code: {
          filename: 'lab03_setup_resources.py',
          label: 'Lab 03 · Idempotent Setup',
          snippet: `lab.setup()
lab.setup()
print("S3:",lab.bucket)
print("SQS:",lab.queue_url())
print("DynamoDB:",lab.ddb.describe_table(TableName=lab.table)["Table"]["TableStatus"])`,
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-04-s3',
      5,
      'Why put documents in S3?',
      'Lab 04 · S3 Content Keys',
      'Store versioned source passages under content-derived S3 keys so queued jobs always read the exact edition they were created for.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Object storage keeps a body of bytes under a key inside a bucket. A bucket is the container. A key is the identifier used to retrieve a particular object.',
        leadParagraphs: [
          'Imagine a question was queued on Monday and a rule changed on Tuesday. If the worker always reads latest.json, the answer can refer to an entirely different rule. This project derives the key from the serialised document bytes. Different content yields a different key. The worker checks the bytes against that key before reading the passages.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Try a change without losing the original', id: 'aws04-editions' },
          {
            type: 'p',
            text: 'The initial handbook says a book can be renewed once. Make an alternative edition saying twice. Upload both, then load each by its original key. Your job message now needs only the source key and question. It never needs to send the entire PDF through the queue.',
          },
          {
            type: 'p',
            text: 'The bundled pages are extracted text. In a full multimodal/document pipeline, extraction or OCR happens before ingestion. In a larger system, split the pages into chunks and build an index before answering requests.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws04-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Is a content-derived key the same as S3 Versioning?',
            blocks: [
              {
                type: 'p',
                text: 'No. The application chooses separate keys here. Bucket versioning is a storage feature that retains multiple versions under a single key. This exercise does not enable bucket versioning.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Predict whether uploading the same pages twice changes the key. Then edit the renewal sentence and compare.',
          },
        ],
        code: {
          filename: 'lab04_s3_ingest.py',
          label: 'Lab 04 · Content-Addressed Keys',
          snippet: `from copy import deepcopy
pages=EVENT["pages"]
key=lab.ingest(pages)
assert lab.ingest(pages)==key
alternate=deepcopy(pages)
alternate[1]["text"]=alternate[1]["text"].replace("once","twice")
other=lab.ingest(alternate)
assert other!=key
print(lab.read(key)[1])
print(lab.read(other)[1])`,
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-05-sqs',
      6,
      'What happens to a job in SQS?',
      'Lab 05 · SQS Queues',
      'Decouple slow generation with SQS visibility windows, receipt handles, and safe retry handling on duplicate deliveries.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A message queue lets a producer submit a work item without waiting for the consumer to finish. Receiving a message temporarily hides it. Deleting it acknowledges completion.',
        leadParagraphs: [
          'Imagine a library request slip. The student keeps the tracking number. A worker takes the slip and reads the source. If the worker disappears before acknowledging it, another worker can eventually try again. A standard queue can deliver a message more than once, so repeated processing needs a safe outcome.',
        ],
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Message received · temporarily invisible',
              note: '180-second visibility timeout prevents another worker from grabbing the same job too early.',
              highlight: true,
              children: [
                { title: 'Worker saves successfully', note: 'Delete using receipt handle → complete' },
                { title: 'Failure before saving', note: 'No deletion → retry after visibility window' },
                { title: 'Failure after saving', note: 'Redelivery → return saved result → delete' },
              ],
            },
          },
          {
            type: 'p',
            text: 'Our queue uses a 180-second visibility window. The worker deletes a received message only after the result is stored. If generation takes longer than the window, a second worker might start processing the same job. Increase visibility or renew it for longer jobs. A production design also needs a retry limit and dead-letter handling for repeated failures.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws05-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What is the difference between job ID and receipt handle?',
            blocks: [
              {
                type: 'p',
                text: 'The application assigns a job ID for the logical task. The queue supplies a receipt handle for a particular delivery. Use the handle from that delivery to delete the message and the job ID to look up the answer.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Submit a question below. In a fresh instance there is no separate worker running, so the answer should still be pending.',
          },
        ],
        code: {
          filename: 'lab05_sqs_submit.py',
          label: 'Lab 05 · Submit Job',
          snippet: `job=lab.submit(EVENT["question"],key)
print("Queued:",job["question"])
print("No result yet:",lab.get(job["id"]) is None)`,
        },
        crossLink: {
          label: 'Redis & Celery Task Queues',
          description: 'Compare SQS visibility windows with Redis/Celery async worker queues.',
          lessonId: 'cloud-redis-celery',
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-06-lambda',
      7,
      'How does Lambda fit into the workflow?',
      'Lab 06 · Lambda Handler',
      'Keep the retrieval handler pure and free of AWS clients so the exact same Python function runs locally or inside SAM Docker.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A Lambda handler is a function that accepts an event and a context. Keeping the search calculation independent of AWS clients makes it easy to run in a notebook or in a Lambda runtime.',
        leadParagraphs: [
          'Count the distinct meaningful words shared between the question and each page. The renewal page contains renew, reserved and book. The printing page contains none of those words. The function returns the strongest passage with its page number. A tie or zero match returns unknown.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Event with text', 'Normalise words', 'Compare pages', 'Return evidence'],
            details: [
              'Receives JSON event holding {"question": ..., "pages": [...]}.',
              'Lowercases and keeps meaningful distinct terms.',
              'Scores overlap against each supplied handbook page.',
              'Returns best matching passage + page, or unknown on zero/tie.',
            ],
          },
          { type: 'h2', text: 'What runs locally?', id: 'aws06-local' },
          {
            type: 'p',
            text: 'The worker calls this Python handler directly. The separate SAM command in Setup runs the same handler in a Docker container using event.json. The event includes the pages, so the container does not need to connect to the host emulator. Neither path creates a managed SQS event-source mapping.',
          },
          {
            type: 'p',
            text: 'This is an illustrative lexical search. Try “library parking price”. One shared word can produce an unrelated match. For a stronger assistant, add explicit answerability checks on top of keyword overlap.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws06-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why keep a standalone handler?',
            blocks: [
              {
                type: 'p',
                text: 'You can compare local and container results on identical events. When they differ, inspect packaging and runtime assumptions before changing retrieval.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Call the handler directly below. Explain why the second question returns unknown and why the third exposes a weakness.',
          },
        ],
        code: {
          filename: 'lab06_lambda_handler.py',
          label: 'Lab 06 · Pure Handler',
          snippet: `for q in [job["question"],"Parking price?","Library parking price?"]:
    print(q,handler({"question":q,"pages":lab.read(key)}))`,
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-07-dynamodb',
      8,
      'Why store results in DynamoDB?',
      'Lab 07 · DynamoDB Idempotency',
      'Persist results keyed by job ID with attribute_not_exists(id) conditional writes so redeliveries never overwrite the first saved outcome.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'DynamoDB stores items identified by keys. Here the partition key is a job ID. A client can retrieve a completed result without scanning all previous requests.',
        leadParagraphs: [
          'The worker first checks for an existing result. If none exists it retrieves the evidence, optionally writes a model draft and conditionally stores the final answer. The condition attribute_not_exists(id) prevents a later attempt from replacing the first saved result.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Exactly what is protected?', id: 'aws07-protected' },
          {
            type: 'p',
            text: 'If the worker crashes after saving but before deleting the queue message, the next delivery can reuse the stored result. If two workers both start before either saves, both may still spend time generating. This condition protects the final record. It does not guarantee a single inference call or a single external side effect.',
          },
          {
            type: 'p',
            text: 'The completed item includes the source key and page number, so you can reconstruct the evidence. Running the same question with a fresh job ID creates a separate result. That is intentional.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws07-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why use a consistent read for this example?',
            blocks: [
              {
                type: 'p',
                text: 'After saving, the requesting application wants to observe that result immediately. This simplifies the demonstration. Real workloads should select consistency based on their read requirements and cost.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Finish the queued job below. Try to overwrite its result and prove that the original survives.',
          },
        ],
        code: {
          filename: 'lab07_dynamodb_store.py',
          label: 'Lab 07 · Conditional Write',
          snippet: `result=lab.until(job)
print(result)
assert result["page"]==2
print("Second write accepted?",lab.store(job["id"],{"status":"wrong"}))
assert lab.get(job["id"])==result
assert lab.process(job)==result`,
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-08-ollama',
      9,
      'How do I add Ollama without using Bedrock?',
      'Lab 08 · Ollama Adapter',
      'Swap quote mode, scripted test generation, and local Ollama (localhost:11434) behind one clean generator function contract.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Ollama can run a language model on your Mac. A generator function converts a question and retrieved evidence into a draft. The rest of the worker can remain unchanged.',
        leadParagraphs: [
          'Use the optional Ollama instructions in Setup & Commands. The worker sends a request to localhost on port 11434. The body includes the model name, prompt, stream false and a short output limit. The cited source remains separate from the generated text. A draft may still drop an important exception.',
        ],
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Host worker reads a passage',
              note: 'All three modes share the exact same worker & DynamoDB storage path.',
              highlight: true,
              children: [
                { title: 'Quote mode', note: 'Exact page text • no model' },
                { title: 'Scripted lab', note: 'Verify the generator interface' },
                { title: 'Ollama · 11434', note: 'Generate locally and check against evidence' },
              ],
            },
          },
          {
            type: 'p',
            text: 'The default cell uses a scripted generator to prove that evidence reaches the generation step. Turn RUN_OLLAMA on only after the model is available. An unknown question should bypass the generator. The first quotation job remains unchanged because this cell creates a fresh job ID.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws08-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Can I point an existing Bedrock client directly at Ollama?',
            blocks: [
              {
                type: 'p',
                text: 'The native request and response shapes differ. This project uses a small adapter with a stable function signature. A Bedrock adapter could later implement the same contract using the provider’s own SDK.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Inspect the evidence before trusting any generated reply. The default response is scripted. Try the live model only after setup.',
          },
        ],
        code: {
          filename: 'lab08_ollama_adapter.py',
          label: 'Lab 08 · Generator Adapter',
          snippet: `RUN_OLLAMA=False
def scripted(q,text):
    return "Demo quotation: "+text
generator=generate if RUN_OLLAMA else scripted
draft_job=lab.submit(EVENT["question"],key)
draft_result=lab.until(draft_job,generator)
print("Draft:",draft_result["draft"])
print("Source:",draft_result["text"])
assert draft_result["page"]==2`,
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-09-terraform',
      10,
      'What is infrastructure as code?',
      'Lab 09 · Terraform IaC',
      'Declare the S3 bucket, SQS queue, and DynamoDB table in main.tf under an isolated p29tf namespace targeting Floci on 4566.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Terraform describes desired resources in configuration files. A provider translates those declarations into API calls. State maps resource declarations to the objects Terraform is managing.',
        leadParagraphs: [
          'Suppose a teammate wants the same three services. Instead of writing down console clicks, share main.tf. The provider points to Floci on port 4566 with dummy credentials. The bucket, queue and table use a separate p29tf prefix to avoid conflict with the Python-created resources.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['init', 'validate', 'plan', 'apply', 'Exercise', 'destroy'],
            details: [
              'Installs the configured AWS provider plugin.',
              'Checks HCL syntax and internal configuration rules.',
              'Diffs desired declarations against state and local backend.',
              'Creates the three disposable p29tf resources on Floci.',
              'Runs python lab.py --terraform against the new namespace.',
              'Removes managed resources cleanly while Floci is still running.',
            ],
          },
          { type: 'h2', text: 'Read the plan before applying', id: 'aws09-plan' },
          {
            type: 'p',
            text: 'Initialisation installs a provider. Validation checks configuration. Planning compares desired resources with the known state and backend. Applying makes changes. Destroy removes the managed resources. The example bucket has force_destroy enabled for disposable local data. Never adapt that setting blindly to real documents.',
          },
          {
            type: 'p',
            text: 'The script below inspects the configuration. Actual Terraform commands are deliberately manual in Setup & Commands. The project’s --terraform switch selects the second namespace and skips Python provisioning.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws09-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why not let both Python and Terraform own the same table?',
            blocks: [
              {
                type: 'p',
                text: 'Independent owners can disagree about its configuration, create conflicts or remove resources unexpectedly. Pick one owner per namespace and keep Terraform state consistent with the emulator instance.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Inspect all three resources below. This snippet only reads infra/main.tf and makes no Terraform changes.',
          },
        ],
        code: {
          filename: 'lab09_inspect_terraform.py',
          label: 'Lab 09 · Read main.tf',
          snippet: `tf=Path("infra/main.tf").read_text()
print("\\n".join(l.strip() for l in tf.splitlines() if 'resource "' in l or "127.0.0.1" in l))
assert tf.count('resource "')==3
assert Lab("p29tf").bucket!=lab.bucket`,
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-10-failures-capacity',
      11,
      'How do I test failures and diagnose a slow queue?',
      'Lab 10 · Failures & Capacity',
      'Estimate worker concurrency with Little’s Law, simulate a generator timeout before saving, and verify safe retry plus integration tests.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'An integration test checks several components working together. A failure experiment deliberately interrupts one step to check that the system can recover.',
        leadParagraphs: [
          'First confirm the endpoint and the selected namespace. Then check whether the source exists, whether the queue received the message and whether the job ID appears in the result table. A timeout is a signal to inspect those stages before replaying requests.',
        ],
        widget: 'queue-capacity',
        richBlocks: [
          { type: 'h2', text: 'Look at capacity', id: 'aws10-capacity' },
          {
            type: 'p',
            text: 'Assume two requests arrive every second and an average generation requires three seconds. In a simple steady-state model about six requests are in service. A target of 75% utilisation gives an estimate of eight independent workers. On one laptop, eight concurrent generations may share the same constrained hardware. Measure the real throughput instead of assuming linear scaling.',
          },
          {
            type: 'p',
            text: 'The failure exercise invokes process directly with the same logical job. No message is sent in this experiment. The first attempt fails before writing. A later attempt can then store the result. For a real received message, the queue would redeliver after visibility expires if the worker did not delete it.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws10-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What should I monitor first?',
            blocks: [
              {
                type: 'p',
                text: 'Measure queue age, number of failed requests, processing time, unknown answers and source quality. A growing queue with stable model time suggests a capacity or arrival-rate problem.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Simulate a failed model call without waiting three minutes for queue redelivery. Then run the eight integration checks.',
          },
        ],
        code: {
          filename: 'lab10_failure_retry.py',
          label: 'Lab 10 · Timeout & Recovery',
          snippet: `import uuid
attempt={"id":uuid.uuid4().hex,"key":key,"question":EVENT["question"]}
def stalled(q,text):
    raise TimeoutError("Simulated timeout")
try:
    lab.process(attempt,stalled)
except TimeoutError as e:
    print(e)
assert lab.get(attempt["id"]) is None
assert lab.process(attempt)["page"]==2
print("Retry succeeded")
checks=subprocess.run([sys.executable,"-m","unittest","-v","test_lab"],capture_output=True,text=True)
print(checks.stderr)
checks.check_returncode()`,
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-11-migrate-real-aws',
      12,
      'How would this move to real AWS?',
      'Lab 11 · Real AWS Migration',
      'Replace local adapters one boundary at a time: encrypted S3, SQS + DLQ, IAM roles, partial batch Lambda responses, and managed inference.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Advanced',
        readTime: '4 min read',
        definition:
          'A migration replaces local adapters and development assumptions with managed resources, explicit permissions and monitored operations. This project intentionally refuses non-local AWS service destinations.',
        leadParagraphs: [
          'Moving from an emulator to production AWS means keeping your pure retrieval logic unchanged while swapping in hardened infrastructure, least-privilege IAM roles, DLQs, and monitored endpoints.',
        ],
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Migration design · separate AWS sandbox',
              note: 'Move one boundary at a time and test IAM, quotas, retries, and billing.',
              highlight: true,
              children: [
                { title: 'Producer', note: 'Authorised request → SQS' },
                { title: 'Batch worker', note: 'Lambda event mapping → S3 → retrieval → optional model' },
                { title: 'Result and recovery', note: 'DynamoDB result • failed records retry • dead-letter queue' },
              ],
            },
          },
          { type: 'h2', text: 'Move one boundary at a time', id: 'aws11-steps' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              '1. Sandbox resources & IAM — Provision an encrypted source bucket, standard queue with a DLQ, and result table with separate least-privilege producer/worker roles and temporary credentials.',
              '2. Managed SQS batch adapter — Consume Records arrays, read S3, run the pure handler, conditionally store results, and return batchItemFailures for partial batch retry.',
              '3. Managed inference endpoint — Replace localhost Ollama with an authorised managed endpoint, enforce timeout/token budgets, and test IAM, network controls, cost, and retention.',
            ],
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws11-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What is missing from a successful emulator test?',
            blocks: [
              {
                type: 'p',
                text: 'Real IAM enforcement, event delivery semantics under load, service quotas, network boundaries and billing are separate checks. A local pass is evidence for the workflow, not a production approval.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Practise partial batch reporting below with two synthetic SQS records. This only demonstrates the response contract and does not create a trigger.',
          },
        ],
        code: {
          filename: 'lab11_partial_batch.py',
          label: 'Lab 11 · Partial Batch Contract',
          snippet: `def simulate_batch(event,consume):
    failures=[]
    for record in event["Records"]:
        try:
            consume(json.loads(record["body"]))
        except (KeyError,ValueError,TimeoutError):
            failures.append({"itemIdentifier":record["messageId"]})
    return {"batchItemFailures":failures}
batch={"Records":[{"messageId":"one","body":json.dumps(job)},
                  {"messageId":"two","body":"malformed"}]}
out=simulate_batch(batch,lab.process)
print(out)
assert out=={"batchItemFailures":[{"itemIdentifier":"two"}]}`,
        },
        crossLink: {
          label: 'AWS / GCP Basics',
          description: 'Review core compute, storage, secrets, and managed DB equivalents across clouds.',
          lessonId: 'cloud-aws-gcp',
        },
      }
    ),
    makeLocalAwsLesson(
      'cloud-aws-lab-12-portfolio',
      13,
      'Portfolio project · Demonstrate a local AWS assistant',
      'Lab 12 · Portfolio Report',
      'Present a reproducible local demo with a trace, deliberate failure recovery, honest cloud boundaries, cleanup plan, and JSON evidence report.',
      {
        sectionLabel: 'Local AWS Labs',
        difficulty: 'Advanced',
        readTime: '3 min read',
        definition:
          'A reproducible demonstration includes setup, a trace, a deliberate failure, an honest boundary and a cleanup plan.',
        leadParagraphs: [
          'Explain what happens from the moment a question enters the queue. Show the source version, a page citation, the conditional result write and what happens if the same job is repeated. Next ask the parking question. Distinguish successful infrastructure from successful retrieval.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Suggested interview story', id: 'aws12-story' },
          {
            type: 'p',
            text: 'I ran an event-driven document assistant locally. The worker consumed queued questions, fetched versioned evidence and recorded answers conditionally. I simulated a generator failure and verified that a retry could complete. The local stack uses a host process for polling, so a real Lambda trigger would require a batch adapter.',
          },
          {
            type: 'p',
            text: 'For a stronger portfolio, add an unseen document, a question with no support, a stale version and three duplicate deliveries. Measure supported-answer accuracy separately from job completion. Record which backend and model were actually enabled. Avoid claiming a live cloud deployment.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'aws12-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How would you clean up after the demo?',
            blocks: [
              {
                type: 'p',
                text: 'If you created Terraform resources, destroy that practice namespace while the emulator is still running. Then stop Moto or bring down the Compose service. Stop any optional model you started. Check the project folder for local state before sharing it.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Create a small evidence report below from the run. No secret keys, prompts or generated text are included.',
          },
        ],
        code: {
          filename: 'lab12_evidence_report.py',
          label: 'Lab 12 · Evidence Report',
          snippet: `report={"endpoint":ENDPOINT,"citation":result["page"],
        "generator":"Ollama" if RUN_OLLAMA else "scripted",
        "result_saved":lab.get(job["id"])==result,
        "checks_passed":checks.returncode==0,
        "cloud_deployed":False}
print(json.dumps(report,indent=2))`,
        },
        docLinks: [
          { source: 'Reference', label: 'AWS Emulator for Docker', url: 'https://docs.aws.amazon.com/emulator/latest/userguide/getting-started-docker.html' },
          { source: 'Reference', label: 'AWS Emulator SDK settings', url: 'https://docs.aws.amazon.com/emulator/latest/userguide/point-sdk-to-emulator.html' },
          { source: 'GitHub', label: 'Floci', url: 'https://github.com/floci-io/floci' },
          { source: 'Reference', label: 'SAM local invoke', url: 'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-local-invoke.html' },
          { source: 'Reference', label: 'Ollama generation', url: 'https://docs.ollama.com/api/generate' },
          { source: 'Reference', label: 'Moto server', url: 'https://docs.getmoto.org/en/latest/docs/server_mode.html' },
          { source: 'Reference', label: 'Terraform AWS provider', url: 'https://registry.terraform.io/providers/hashicorp/aws/latest/docs' },
        ],
      }
    ),
  ],
};
