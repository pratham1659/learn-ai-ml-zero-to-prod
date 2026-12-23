import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'capstone.py', snippet: '' };

function makeCapLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'genai-capstone-projects',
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
    code: blogDoc.codeExamples?.[0] ?? blogDoc.code ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const genaiCapstoneProjectsModule: Module = {
  id: 'genai-capstone-projects',
  order: 12,
  title: 'Capstone Projects & Glossary',
  shortTitle: 'Capstone Projects',
  description:
    'Nine progressive portfolio projects from a beginner next-word predictor through semantic search, Chat with PDF, local chatbots, LangGraph agents, MCP assistants, LoRA fine-tuning, and a production Dockerized AI app — plus a quick glossary.',
  tone: 'accent',
  lessons: [
    makeCapLesson(
      'genai-cap-roadmap',
      1,
      'Capstone Roadmap: 9 Projects From Beginner to Production',
      'Project Roadmap',
      'Build one focused project per level — reusing your PDF assistant as you grow into tools, fine-tuning, FastAPI, Docker, and monitoring.',
      {
        sectionLabel: 'Capstone Projects',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Start small with a probability-based next-word predictor, add prompting and semantic search next, combine them into a citation-backed PDF assistant, and then evolve that exact app with tools, LangGraph, MCP, LoRA fine-tuning, FastAPI, and Docker.',
        ],
        diagram: {
          caption: 'Progressive build order — reuse the same core assistant as you layer on new capabilities.',
          steps: [
            { id: 'b', label: 'Beginner (1–2)', sublabel: 'NLP & prompts', detail: 'Next-word predictor & AI text summarizer.', tone: 'sage' },
            { id: 'i', label: 'Intermediate (3–5)', sublabel: 'Search & RAG', detail: 'Semantic search engine, Chat with PDF & private local chatbot.', tone: 'sky' },
            { id: 'a', label: 'Advanced (6–8)', sublabel: 'Agents & LoRA', detail: 'Research assistant, personal MCP assistant & fine-tuned chatbot.', tone: 'amber' },
            { id: 'p', label: 'Production (9)', sublabel: 'FastAPI + Docker', detail: 'Packaged end-to-end app with latency, error logs & README benchmarks.', tone: 'coral' },
          ],
        },
        table: {
          headers: ['#', 'Project', 'Level', 'Core Concepts', 'Key Demo Challenge'],
          rows: [
            ['1', 'Next-word predictor', 'Beginner', 'NLP, probability counts', 'Show what happens on an unseen phrase'],
            ['2', 'AI text summarizer', 'Beginner', 'LLM APIs, prompting', 'Mark every unsupported detail vs source'],
            ['3', 'Semantic search engine', 'Intermediate', 'Embeddings, cosine similarity', 'Compare keywords vs embeddings on 5 paraphrases'],
            ['4', 'Chat with PDF', 'Intermediate', 'RAG, chunking, citations', 'Show page citation + unanswerable question'],
            ['5', 'Private local chatbot', 'Intermediate', 'Ollama, local embeddings', 'Disconnect network and verify answers still work'],
            ['6', 'AI research assistant', 'Advanced', 'Agents, tools, LangGraph', 'Handle conflicting sources + cap search steps'],
            ['7', 'Personal AI assistant', 'Advanced', 'MCP, memory, tool calling', 'Clarify ambiguous request + confirm before save'],
            ['8', 'Fine-tuned domain chatbot', 'Advanced', 'LoRA, model training', 'Compare few-shot vs LoRA adherence & errors'],
            ['9', 'End-to-end AI application', 'Production', 'FastAPI, Docker, monitoring', 'Demo healthy, model-down & missing-doc states'],
          ],
        },
      }
    ),

    makeCapLesson(
      'genai-cap-beginner',
      2,
      'Beginner Capstones: Next-Word Predictor & AI Text Summarizer',
      'Next-Word & Summarizer',
      'Projects 1 & 2: build probability-driven text prediction from counts and a fact-preserving 3-bullet summarizer with grounding checks.',
      {
        sectionLabel: 'Capstone Projects',
        difficulty: 'Beginner',
        readTime: '4 min read',
        leadParagraphs: [
          'Project 1 (Next-word predictor): count how often each word follows a phrase like "I like" across 20 short sentences, turn counts into probabilities, and sample continuations.',
          'Project 2 (AI text summarizer): send a short article to a local or hosted LLM requesting exactly 3 bullets preserving names and dates — then audit every claim against the source.',
        ],
        callout: {
          kind: 'worked',
          title: 'Demo Challenges to Pass Before Moving On',
          body: 'Project 1: feed an unseen phrase and explain clearly how your model handles zero counts (fallback / smoothing / abstention). Project 2: highlight every unsupported or drifted detail in the generated summary.',
        },
        codeExamples: [
          {
            filename: 'next_word_predictor.py',
            label: 'Project 1: Next-Word Predictor',
            snippet: `from collections import Counter
import random

def build_bigram_model(sentences: list[str]) -> dict[str, Counter]:
    model: dict[str, Counter] = {}
    for s in sentences:
        words = s.lower().split()
        for i in range(len(words) - 1):
            model.setdefault(words[i], Counter())[words[i + 1]] += 1
    return model

def predict_probs(model: dict[str, Counter], word: str) -> dict[str, float]:
    counts = model.get(word.lower())
    if not counts:
        return {}
    total = sum(counts.values())
    return {w: round(c / total, 3) for w, c in counts.most_common()}

if __name__ == "__main__":
    corpus = [
        "i read books", "i read poems", "i read books",
        "i drink tea", "i drink tea", "i drink coffee",
    ]
    mdl = build_bigram_model(corpus)
    token = input("Word to continue (default 'read'): ").strip() or "read"
    probs = predict_probs(mdl, token)
    if not probs:
        print(f"Unseen word '{token}' -> fallback: cannot predict without counts.")
    else:
        print("Next-word probabilities:", probs)
        pick = random.choices(list(probs), weights=list(probs.values()), k=1)[0]
        print("Sampled continuation:", f"{token} {pick}")`,
          },
          {
            filename: 'summary_verifier.py',
            label: 'Project 2: Prompt + Fact Audit',
            snippet: `import json

PROMPT_TEMPLATE = """Summarize the article into exactly 3 bullets.
Preserve all exact names, numbers, and dates. Do not add outside facts.
Return JSON: {"bullets": ["...", "...", "..."]}

Article:
{article}"""

def validate_summary_json(raw_json: str) -> dict:
    data = json.loads(raw_json)
    bullets = data.get("bullets", [])
    assert isinstance(bullets, list) and len(bullets) == 3, "Need exactly 3 bullets"
    return data

if __name__ == "__main__":
    sample_reply = json.dumps({
        "bullets": [
            "Service v2.4 launched on 2026-03-12 by the Platform team.",
            "p95 latency fell from 420 ms to 180 ms after caching.",
            "Rollout completed across us-east and eu-west regions.",
        ]
    })
    print("Validated:", validate_summary_json(sample_reply))`,
          },
        ],
      }
    ),

    makeCapLesson(
      'genai-cap-intermediate',
      3,
      'Intermediate Capstones: Semantic Search, Chat with PDF & Local Bot',
      'Search, PDF & Local Bot',
      'Projects 3, 4 & 5: cosine-ranked FAQ search, heading-chunked PDF assistant with page citations, and an offline private local chatbot.',
      {
        sectionLabel: 'Capstone Projects',
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Project 3 (Semantic search engine): embed 20 short FAQs, rank by cosine similarity, and display the top 3 matches — comparing against exact keyword search on 5 paraphrased queries.',
          'Project 4 (Chat with PDF): split a handbook by heading while keeping page numbers, retrieve top passages, and cite exact pages (plus gracefully refuse unanswerable questions!).',
          'Project 5 (Private local chatbot): swap in a local model runner (e.g. Ollama) + local embeddings + local index — disconnect Wi-Fi to prove zero external API calls.',
        ],
        diagram: {
          caption: 'Offline RAG baseline flow used by Projects 3, 4 & 5.',
          steps: [
            { id: 'doc', label: 'Split + Metadata', sublabel: 'page & heading', detail: 'Keep exact source IDs and page numbers on every chunk.', tone: 'stone' },
            { id: 'idx', label: 'Index Vectors', sublabel: 'cosine / BM25', detail: 'Combine dense semantic similarity with exact keyword hits.', tone: 'sky' },
            { id: 'ret', label: 'Top-K Retrieve', sublabel: 'best chunks', detail: 'Abstain cleanly when top score sits below your threshold.', tone: 'amber' },
            { id: 'gen', label: 'Cited Answer', sublabel: 'local or API', detail: 'Quote/ground claims strictly from retrieved passages + source ID.', tone: 'sage' },
          ],
        },
        codeExamples: [
          {
            filename: 'semantic_cosine_and_rag.py',
            label: 'Projects 3 & 4: Cosine + Cited RAG',
            snippet: `from math import sqrt
import re

def cosine(a: list[float], b: list[float]) -> float:
    norm = lambda v: sqrt(sum(x * x for x in v))
    denom = norm(a) * norm(b)
    return 0.0 if denom == 0 else sum(x * y for x, y in zip(a, b)) / denom

def offline_rag_answer(question: str, rules: dict[str, str]) -> dict[str, str | None]:
    q_words = set(re.findall(r"\\w+", question.lower()))
    best_id, best_score = None, 0
    for rid, text in rules.items():
        score = len(q_words & set(re.findall(r"\\w+", text.lower())))
        if score > best_score:
            best_id, best_score = rid, score
    if not best_id or best_score == 0:
        return {"answer": "Not covered in the handbook.", "source": None}
    return {"answer": rules[best_id], "source": best_id}

if __name__ == "__main__":
    # Project 3: toy cosine ranking (1=loans, 0=hours)
    query_vec = [1.0, 0.0]
    docs = {"loans": [1.0, 0.0], "mixed": [0.7, 0.7], "hours": [0.0, 1.0]}
    ranked = sorted(docs.items(), key=lambda kv: cosine(query_vec, kv[1]), reverse=True)
    print("Cosine ranking:", [(k, round(cosine(query_vec, v), 3)) for k, v in ranked])

    # Project 4: offline cited lookup + refusal demo
    handbook = {
        "R1": "Members can borrow four books.",
        "R2": "Renew a book once unless it is reserved.",
    }
    q = input("Ask handbook (default 'Can I renew a reserved book?'): ").strip() or "Can I renew a reserved book?"
    print("Answer:", offline_rag_answer(q, handbook))
    print("Unanswerable:", offline_rag_answer("Where is parking?", handbook))`,
          },
        ],
      }
    ),

    makeCapLesson(
      'genai-cap-advanced-prod',
      4,
      'Advanced & Production Capstones: Agents, MCP, LoRA & End-to-End App',
      'Agents, MCP, LoRA & Prod',
      'Projects 6, 7, 8 & 9: LangGraph research assistant, MCP personal assistant with HITL confirmation, LoRA vs few-shot comparison, and Dockerized FastAPI deployment.',
      {
        sectionLabel: 'Capstone Projects',
        difficulty: 'Advanced',
        readTime: '5 min read',
        leadParagraphs: [
          'Project 6 (AI research assistant): use LangGraph to plan sub-questions, search approved sources, reconcile conflicting claims, and bound max search steps.',
          'Project 7 (Personal AI assistant): expose calendar lookup + reminder draft via MCP tools — keep durable preferences separate from temporary chat history and ask confirmation before saving.',
          'Project 8 (Fine-tuned domain chatbot): collect approved examples for a narrow writing style, then benchmark few-shot prompting vs LoRA on unseen inputs (format adherence + factual errors).',
          'Project 9 (End-to-end AI application): wrap your PDF assistant in FastAPI + small UI + Docker, logging response latency and retrieval failures across healthy, model-down, and missing-doc cases.',
        ],
        table: {
          headers: ['Project', 'Must-Have Safety / Eval Check', 'Portfolio README Proof'],
          rows: [
            ['6. Research assistant', 'Bounded step limit + conflict handling', 'Trace showing two disagreeing sources cited fairly'],
            ['7. Personal MCP assistant', 'Clarify ambiguity + human confirmation', 'Screenshot of draft → user confirm → write'],
            ['8. Fine-tuned chatbot', 'Unseen test split vs few-shot baseline', 'Table of format pass-rate & factual errors'],
            ['9. End-to-end app', 'Graceful 503/404 handling + Docker', 'Measured p50/p95 latency + setup instructions'],
          ],
        },
        codeExamples: [
          {
            filename: 'tool_due_date_and_memory.py',
            label: 'Project 7: Safe Tool + Memory Calc',
            snippet: `from datetime import date, timedelta

def due_date(start_iso: str, days: int) -> str:
    if type(days) is not int or days <= 0 or days > 90:
        raise ValueError("days must be an int between 1 and 90")
    start = date.fromisoformat(start_iso)
    return (start + timedelta(days=days)).isoformat()

def raw_weight_gb(billions: float, bits: int) -> float:
    return billions * bits / 8.0

if __name__ == "__main__":
    print("Due date (+14 days):", due_date("2026-06-10", 14))
    # Project 8 quick LoRA/quantization memory intuition
    for bits in [16, 8, 4]:
        print(f"3B model @ {bits:>2}-bit -> {raw_weight_gb(3, bits):.1f} GB raw weights")`,
            note: 'Notice strict runtime validation inside tool functions — never trust raw LLM arguments.',
          },
        ],
      }
    ),

    makeCapLesson(
      'genai-quick-glossary',
      5,
      'AI & GenAI Quick Glossary',
      'Quick Glossary',
      'Concise one-line definitions for every core term — from Dataset, Parameter, Token, and Tensor through Embeddings, RAG, Fine-Tuning, and AI Agents.',
      {
        sectionLabel: 'Capstone Projects',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: [
          'Keep this compact glossary handy for quick revision before interviews, code reviews, or architecture discussions.',
        ],
        table: {
          headers: ['Term', 'Plain-English Definition'],
          rows: [
            ['Algorithm', 'A step-by-step procedure for solving a problem'],
            ['Dataset', 'Collection of examples used for learning or evaluation'],
            ['Model', 'A mathematical system that learns patterns to make predictions'],
            ['Training', 'Adjusting internal parameters to reduce loss on examples'],
            ['Inference', 'Running a trained model on new input to produce output'],
            ['Parameter', 'An internal numerical weight learned during training'],
            ['Vector / Matrix / Tensor', '1D list / 2D table / N-D array of numbers'],
            ['Loss', 'Number measuring how wrong a model’s prediction is'],
            ['Token', 'Small text unit (word or subword) processed by a model'],
            ['Prompt', 'Instructions and context supplied to a model'],
            ['Embedding', 'Dense numerical vector capturing semantic meaning'],
            ['Context window', 'Maximum tokenized input + output a model processes at once'],
            ['Hallucination', 'A confident statement that is false or unsupported by evidence'],
            ['Fine-tuning', 'Additional training of an existing model on task-specific data'],
            ['RAG', 'Retrieving relevant external documents to ground generated answers'],
            ['AI agent', 'A system that chooses actions and calls tools to reach a goal'],
          ],
        },
      }
    ),
  ],
};
