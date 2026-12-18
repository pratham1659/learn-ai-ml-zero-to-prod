import type { Module } from '../../../types/course';

export const genaiModule02: Module = {
  id: 'genai-m2-preprocessing',
  order: 2,
  title: 'Text Preprocessing',
  shortTitle: 'Preprocessing',
  description: 'Clean noisy raw text into reliable inputs using normalization, tokenization, and chunking before embedding or prompting.',
  tone: 'sky',
  lessons: [
    {
      id: 'genai-m2-l1-cleaning',
      moduleId: 'genai-m2-preprocessing',
      order: 1,
      title: 'Cleaning & Normalizing Raw Text',
      shortTitle: 'Text Cleaning',
      duration: '3 min',
      tagline: 'Strip HTML tags, extra whitespace, and boilerplate noise before passing logs or docs into ML models or embeddings.',
      analogy: {
        title: 'Sanitizing API Input',
        body: 'You trim whitespace and strip unsafe HTML before saving to Postgres—text preprocessing does the same hygiene pass for NLP and RAG.',
      },
      keyTakeaways: [
        'Keep punctuation/casing for modern LLMs; strip noise mainly for classic ML and dirty HTML scrapes.',
        'Removing duplicate headers/footers prevents wasted tokens and polluted vector search.',
        'Wrap cleaning steps in a typed pipeline so training and inference behave identically.',
      ],
      viewBox: [760, 260],
      nodes: [
        { id: 'raw', label: 'Raw Scrape', sublabel: '<b>502  ERR</b>', x: 96, y: 130, tone: 'coral', w: 128 },
        { id: 'html', label: 'Strip Markup', sublabel: 'remove HTML/URLs', x: 286, y: 130, tone: 'amber', w: 138 },
        { id: 'norm', label: 'Normalize', sublabel: 'whitespace / case', x: 478, y: 130, tone: 'sky', w: 136 },
        { id: 'clean', label: 'Clean Text', sublabel: '"502 err"', x: 660, y: 130, tone: 'sage', w: 124 },
      ],
      edges: [
        { id: 'e1', from: 'raw', to: 'html' },
        { id: 'e2', from: 'html', to: 'norm' },
        { id: 'e3', from: 'norm', to: 'clean' },
      ],
      steps: [
        {
          title: 'Dirty input enters',
          caption: 'Scraped status logs often include markup tags, tabs, and inconsistent casing.',
          activeNodes: ['raw'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: '<b>502</b>' },
          state: { text: '<b>502   ERR</b>  \\n' },
          changedKeys: ['text'],
        },
        {
          title: 'HTML tags stripped',
          caption: 'Removing markup cuts meaningless tokens that add noise to embeddings.',
          activeNodes: ['html'],
          visitedNodes: ['raw'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: '502   ERR' },
          state: { text: '502   ERR  ' },
          changedKeys: ['text'],
        },
        {
          title: 'Normalized output ready',
          caption: 'Collapsed whitespace and clean casing produce consistent text ready for chunking.',
          activeNodes: ['norm', 'clean'],
          visitedNodes: ['raw', 'html'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: '502 err' },
          badge: 'Normalized',
          state: { text: '502 err', token_saved: '42%' },
          changedKeys: ['text', 'token_saved'],
        },
      ],
      code: {
        filename: 'clean_text.py',
        snippet: `import re
from pydantic import BaseModel

class LogPayload(BaseModel):
    raw: str

def normalize_log(payload: LogPayload) -> str:
    no_html = re.sub(r"<[^>]+>", " ", payload.raw)
    return " ".join(no_html.lower().split())

print(normalize_log(LogPayload(raw="<b>502   ERR</b>\\n")))`,
        note: 'Always apply the exact same normalization function during both indexing and query time.',
      },
      quiz: {
        question: 'Why avoid aggressively stripping punctuation/casing when feeding text to modern LLMs?',
        options: [
          'Casing, code syntax, and punctuation carry real semantic meaning for LLMs',
          'LLMs crash if given uppercase letters',
          'Python strings cannot store punctuation',
        ],
        correctIndex: 0,
        explanation: 'Classic bag-of-words needed heavy stemming; LLMs read capitalization, JSON braces, and code punctuation meaningfully.',
      },
      sourceRef: '05_GenerativeAI/02_Data_Preprocessing/Text-Preprocessing.ipynb',
    },
    {
      id: 'genai-m2-l2-chunking',
      moduleId: 'genai-m2-preprocessing',
      order: 2,
      title: 'Recursive Chunking & Overlap',
      shortTitle: 'Text Chunking',
      duration: '3 min',
      tagline: 'Split long docs into LLM-sized chunks with a small overlap so sentences at boundaries never lose their context.',
      analogy: {
        title: 'Index Cards With Overlapping Headers',
        body: 'Cutting a manual blindly every 500 characters slices sentences in half. Adding a small overlap repeats the last line on the next card.',
      },
      keyTakeaways: [
        'Start with RecursiveCharacterTextSplitter (splits by paragraph → line → word).',
        'Typical RAG defaults: chunk_size=500–1000 chars, chunk_overlap=10–20%.',
        'Smaller chunks improve retrieval precision; larger chunks preserve surrounding context.',
      ],
      viewBox: [760, 260],
      nodes: [
        { id: 'doc', label: 'Long Spec', sublabel: '2,400 chars', x: 102, y: 130, tone: 'stone', w: 128 },
        { id: 'split', label: 'Recursive Split', sublabel: 'size=800, ov=120', x: 318, y: 130, tone: 'amber', w: 152 },
        { id: 'c1', label: 'Chunk 1', sublabel: '0 – 800', x: 562, y: 66, tone: 'sky', w: 126, h: 46 },
        { id: 'c2', label: 'Chunk 2', sublabel: '680 – 1480', x: 562, y: 132, tone: 'lavender', w: 126, h: 46 },
        { id: 'c3', label: 'Chunk 3', sublabel: '1360 – 2160', x: 562, y: 198, tone: 'sage', w: 126, h: 46 },
      ],
      edges: [
        { id: 'e1', from: 'doc', to: 'split', label: 'markdown' },
        { id: 'e2', from: 'split', to: 'c1' },
        { id: 'e3', from: 'split', to: 'c2' },
        { id: 'e4', from: 'split', to: 'c3' },
      ],
      steps: [
        {
          title: 'Document enters splitter',
          caption: 'Sending an entire 50-page handbook into every prompt wastes context and dilutes recall.',
          activeNodes: ['doc'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: '2400 ch' },
          state: { doc_chars: 2400, chunks: 0 },
          changedKeys: ['doc_chars'],
        },
        {
          title: 'Split along natural boundaries',
          caption: 'The splitter breaks on headings/paragraphs first before ever cutting mid-sentence.',
          activeNodes: ['split', 'c1', 'c2', 'c3'],
          visitedNodes: ['doc'],
          activeEdges: ['e2', 'e3', 'e4'],
          packets: [
            { edgeId: 'e2', label: 'c1' },
            { edgeId: 'e3', label: 'c2' },
            { edgeId: 'e4', label: 'c3' },
          ],
          badge: '120-char overlap',
          state: { chunk_size: 800, overlap: 120, chunks: 3 },
          changedKeys: ['chunk_size', 'overlap', 'chunks'],
        },
      ],
      code: {
        filename: 'chunk_docs.py',
        snippet: `from langchain_text_splitters import RecursiveCharacterTextSplitter
from pydantic import BaseModel

class DocInput(BaseModel):
    content: str
    chunk_size: int = 800
    chunk_overlap: int = 120

def split_doc(doc: DocInput) -> list[str]:
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=doc.chunk_size,
        chunk_overlap=doc.chunk_overlap,
    )
    return splitter.split_text(doc.content)`,
        note: 'Tune chunk size against real questions—not guesswork.',
      },
      quiz: {
        question: 'Why do RAG pipelines set a non-zero chunk_overlap?',
        options: [
          'To preserve meaning when an idea spans across a chunk boundary',
          'To double the vector database bill on purpose',
          'Because embedding models reject chunks without duplicates',
        ],
        correctIndex: 0,
        explanation: 'Overlap keeps the tail of chunk N visible at the head of chunk N+1 so retrieval does not lose context.',
      },
      sourceRef: '05_GenerativeAI/06_LangChain_and_LCEL/02_rag_and_memory/02_rag_components.ipynb',
    },
  ],
};
