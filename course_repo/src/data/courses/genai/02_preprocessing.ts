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

print(normalize_log(LogPayload(raw="<b>502   ERR</b>\\n")))

# Expected Output:
# 502 err`,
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
    return splitter.split_text(doc.content)

# Sample Output:
# split_doc(DocInput(content="API Gateway Runbook\\n\\nCheck upstream health."))
# ['API Gateway Runbook\\n\\nCheck upstream health.']`,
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
    {
      id: 'genai-m2-l3-tiktokenizer',
      moduleId: 'genai-m2-preprocessing',
      order: 3,
      title: 'Tokenization Playground (Tiktokenizer)',
      shortTitle: 'Live Tokenizer',
      duration: '5 min',
      tagline: 'See exactly how LLMs split text, code, JSON, whitespace, and emojis into BPE subword tokens and integer IDs.',
      analogy: {
        title: 'LEGO Bricks Instead of Whole Words',
        body: 'LLMs never read raw sentences or characters one by one—they snap text into common reusable chunks (tokens) from a fixed vocabulary dictionary, just like building words out of numbered LEGO bricks.',
      },
      keyTakeaways: [
        'Byte-Pair Encoding (BPE) keeps common words as 1 token and splits rare words, code, and numbers into subwords.',
        'Whitespace, indentation, and punctuation directly change token boundaries and counts.',
        'Every token maps to a deterministic integer ID (e.g., o200k_base has 200,019 IDs; cl100k_base has 100,277).',
      ],
      nodes: [],
      edges: [],
      steps: [],
      tokenizerPlayground: { initialTab: 'playground' },
      docLinks: [
        {
          label: 'Tiktokenizer (dqbd)',
          url: 'https://github.com/dqbd/tiktokenizer',
          source: 'GitHub',
        },
        {
          label: 'OpenAI tiktoken',
          url: 'https://github.com/openai/tiktoken',
          source: 'OpenAI',
        },
        {
          label: 'OpenAI Tokenizer Tool',
          url: 'https://platform.openai.com/tokenizer',
          source: 'OpenAI',
        },
        {
          label: 'Split by Token',
          url: 'https://docs.langchain.com/oss/python/integrations/splitters/split_by_token',
          source: 'LangChain',
        },
      ],
      code: {
        filename: 'count_tokens.py',
        snippet: `import tiktoken
from pydantic import BaseModel

class TokenRequest(BaseModel):
    model: str = "gpt-4o"
    text: str

def inspect_tokens(req: TokenRequest) -> dict:
    enc = tiktoken.encoding_for_model(req.model)
    ids = enc.encode(req.text)
    pieces = [enc.decode([i]) for i in ids]
    return {"encoding": enc.name, "count": len(ids), "pieces": pieces}

print(inspect_tokens(TokenRequest(text="HTTP 502: Upstream timeout 🚀")))

# Expected Output:
# {'encoding': 'o200k_base', 'count': 9, 'pieces': ['HTTP', ' ', '502', ':', ' Up', 'stream', ' timeout', ' \\xf0\\x9f', '\\x9a\\x80']}`,
        note: 'Install with `pip install tiktoken pydantic`. Always count tokens using the exact model encoding you ship in production.',
      },
      comparison: {
        headers: ['Rule of Thumb', 'Typical Ratio', 'Watch Out For'],
        rows: [
          ['English prose', '~4 chars / token', 'Extra leading spaces merge with the word after them'],
          ['JSON / Python code', '~2.5–3.5 chars / token', 'Deep indentation & repeated keys inflate token cost'],
          ['Numbers / UUIDs', '1–3 digits / token', 'Long IDs & timestamps split into awkward numeric chunks'],
          ['Non-English / Emojis', '1–4 tokens / char', 'Multibyte UTF-8 scripts cost far more in smaller vocabs'],
        ],
      },
      quiz: {
        question: 'Why does changing "hello" to " hello" (leading space) often produce a different token ID in BPE?',
        options: [
          'BPE attaches leading spaces to common words as separate vocabulary entries',
          'LLMs delete spaces randomly during inference',
          'UTF-8 encodes spaces as 4 bytes each',
        ],
        correctIndex: 0,
        explanation: 'In GPT tokenizers, `" hello"` is usually a single distinct token from `"hello"` so English prose compresses more efficiently.',
      },
    },
    {
      id: 'genai-m2-l4-chat-templates',
      moduleId: 'genai-m2-preprocessing',
      order: 4,
      title: 'Chat Templates & Special Tokens',
      shortTitle: 'Chat Templates',
      duration: '4 min',
      tagline: 'Inspect how Chat APIs wrap system, user, and assistant messages with hidden delimiter tokens before inference.',
      analogy: {
        title: 'Structured Envelopes on a Message Bus',
        body: 'You never drop raw text onto a microservice queue—you wrap it with headers like sender, role, and EOF markers. ChatML special tokens do that exact framing for LLMs.',
      },
      keyTakeaways: [
        'Chat models wrap every turn in special tokens like <|im_start|>, <|im_sep|>, and <|im_end|>.',
        'Every extra message adds fixed framing overhead tokens beyond your visible text.',
        'gpt-3.5-turbo separates roles with newlines (\\n), while gpt-4 / gpt-4o use <|im_sep|>.',
      ],
      nodes: [],
      edges: [],
      steps: [],
      tokenizerPlayground: { initialTab: 'chat-template' },
      docLinks: [
        {
          label: 'Tiktokenizer Source',
          url: 'https://github.com/dqbd/tiktokenizer',
          source: 'GitHub',
        },
        {
          label: 'OpenAI tiktoken',
          url: 'https://github.com/openai/tiktoken',
          source: 'OpenAI',
        },
        {
          label: 'HF Tokenizer Summary',
          url: 'https://huggingface.co/docs/transformers/tokenizer_summary',
          source: 'Hugging Face',
        },
      ],
      code: {
        filename: 'chat_token_overhead.py',
        snippet: `import tiktoken
from pydantic import BaseModel

class ChatMessage(BaseModel):
    role: str
    content: str

def count_chat_tokens(messages: list[ChatMessage], model: str = "gpt-4o") -> int:
    enc = tiktoken.encoding_for_model(model)
    total = 3  # trailing assistant reply primer
    for msg in messages:
        total += 3 + len(enc.encode(msg.role)) + len(enc.encode(msg.content))
    return total

print(count_chat_tokens([ChatMessage(role="user", content="Ping API status")]))

# Expected Output:
# 10`,
        note: 'In production, also check `response.usage.prompt_tokens` returned by the API to verify exact billing.',
      },
      comparison: {
        headers: ['Special Token', 'cl100k_base ID', 'o200k_base ID', 'Purpose'],
        rows: [
          ['<|im_start|>', '100264', '200264', 'Marks the start of a role message'],
          ['<|im_end|>', '100265', '200265', 'Signals the end of a turn (stop token)'],
          ['<|im_sep|>', '100266', '200266', 'Separates role header from content (gpt-4 / 4o)'],
          ['<|endoftext|>', '100257', '199999', 'Base document boundary token'],
        ],
      },
      quiz: {
        question: 'Why is your API prompt_tokens count always slightly higher than counting your message text alone?',
        options: [
          'The API injects special delimiter tokens around every role and adds a trailing assistant primer',
          'OpenAI rounds every prompt up to the nearest 100 tokens',
          'Tokenizers duplicate the system message twice automatically',
        ],
        correctIndex: 0,
        explanation: 'Chat framing adds `<|im_start|>`, role separators (`<|im_sep|>` or `\\n`), `<|im_end|>`, and the trailing assistant turn cue.',
      },
    },
    {
      id: 'genai-m2-l5-compare-encodings',
      moduleId: 'genai-m2-preprocessing',
      order: 5,
      title: 'Comparing Encodings & Token Costs',
      shortTitle: 'Compare Encodings',
      duration: '4 min',
      tagline: 'Benchmark o200k_base, cl100k_base, p50k_base, and r50k_base side-by-side to see how vocab size cuts cost and latency.',
      analogy: {
        title: 'Bigger Shorthand Dictionary = Shorter Telegram',
        body: 'Paying per word on a telegram? A dictionary with 200k shorthand codes lets you say the same sentence in fewer words than a 50k dictionary—especially for code and non-English text.',
      },
      keyTakeaways: [
        'o200k_base doubles cl100k_base’s vocabulary (~200k vs ~100k), cutting token counts sharply for multilingual & structured inputs.',
        'Open-source models use distinct tokenizers (Llama 3 ≈128k, Qwen 2.5 ≈152k, Gemma ≈256k), so never mix counts across vendors.',
        'In RAG pipelines, split chunks by tokens (not just chars) when targeting tight context windows.',
      ],
      nodes: [],
      edges: [],
      steps: [],
      tokenizerPlayground: { initialTab: 'compare' },
      docLinks: [
        {
          label: 'Token Text Splitter',
          url: 'https://docs.langchain.com/oss/python/integrations/splitters/split_by_token',
          source: 'LangChain',
        },
        {
          label: 'OpenAI tiktoken',
          url: 'https://github.com/openai/tiktoken',
          source: 'OpenAI',
        },
        {
          label: 'js / WASM tiktoken',
          url: 'https://github.com/dqbd/tiktoken',
          source: 'GitHub',
        },
        {
          label: 'HF Tokenizer Summary',
          url: 'https://huggingface.co/docs/transformers/tokenizer_summary',
          source: 'Hugging Face',
        },
      ],
      code: {
        filename: 'compare_encodings.py',
        snippet: `import tiktoken
from pydantic import BaseModel

class BenchInput(BaseModel):
    text: str
    encodings: list[str] = ["o200k_base", "cl100k_base", "p50k_base", "r50k_base"]

def compare_encodings(item: BenchInput) -> dict[str, int]:
    return {
        name: len(tiktoken.get_encoding(name).encode(item.text))
        for name in item.encodings
    }

print(compare_encodings(BenchInput(text='{"status": 502, "msg": "नमस्ते 🚀"}')))

# Expected Output:
# {'o200k_base': 17, 'cl100k_base': 20, 'p50k_base': 25, 'r50k_base': 25}`,
        note: 'Pair this check with `RecursiveCharacterTextSplitter.from_tiktoken_encoder(...)` for exact token-bounded RAG chunks.',
      },
      quiz: {
        question: 'Which OpenAI encoding generally uses the fewest tokens for multilingual text and JSON payloads?',
        options: [
          'o200k_base (~200k vocabulary)',
          'r50k_base (~50k vocabulary)',
          'gpt2 (~50k vocabulary)',
        ],
        correctIndex: 0,
        explanation: 'o200k_base doubles the vocabulary size of cl100k_base and quadruples r50k_base, letting common multilingual phrases and JSON syntax fit into fewer tokens.',
      },
    },
  ],
};
