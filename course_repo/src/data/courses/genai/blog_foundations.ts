import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

function makeBlogLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'genai-blog-foundations',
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
    code: blogDoc.code ?? { filename: 'concept.py', snippet: '' },
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const genaiBlogFoundations: Module = {
  id: 'genai-blog-foundations',
  order: 1,
  title: 'Generative AI & LLM Foundations',
  shortTitle: 'LLM Foundations',
  description:
    'Core concepts behind generative models, tokens, embeddings, autoregressive decoding, parameters, training vs inference, and hallucinations.',
  tone: 'sage',
  lessons: [
    makeBlogLesson(
      'genai-blog-what-is-genai',
      1,
      'What is generative AI?',
      'What Is GenAI',
      'Models that learn patterns from training data and produce new content conditioned on a prompt or input.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '2 min read',
        definition:
          'Generative AI refers to models that learn patterns from training data and produce new content such as text, images, code, or audio.',
        leadParagraphs: [
          'Instead of only assigning a label to an input, these models generate outputs conditioned on a prompt or other input.',
        ],
        callout: {
          kind: 'example',
          title: 'Conditional generation in practice',
          body: 'A text-to-SQL model can turn “show monthly sales” into a query. An image generator can create a new product mock-up from a description. Both generate output conditioned on inputs, rather than simply returning a predefined class.',
        },
        bodyParagraphs: [
          'A language model, for example, generates a response by repeatedly predicting tokens. Its outputs can be useful without being guaranteed factual.',
        ],
        diagram: {
          caption: 'Generative models create new sequences conditioned on your prompt rather than returning a fixed class ID.',
          steps: [
            { id: 'in', label: 'Prompt / input', sublabel: '"show monthly sales"', detail: 'Natural-language instruction, image brief, or starting context.', tone: 'stone' },
            { id: 'gen', label: 'Generative model', sublabel: 'learned patterns', detail: 'Produces plausible new content token by token from training distributions.', tone: 'sky' },
            { id: 'out', label: 'New output', sublabel: 'SQL / text / code', detail: 'Useful draft output—still requires verification when facts matter.', tone: 'lavender' },
          ],
        },
        richBlocks: [
          { type: 'h2', text: 'How AI, ML, Deep Learning & GenAI Connect', id: 'genai-hierarchy' },
          {
            type: 'tree',
            variant: 'nested',
            root: {
              title: 'Artificial intelligence (AI)',
              note: 'The broad field of building intelligent systems',
              highlight: true,
              children: [
                { title: 'Rule-based reasoning', note: 'Apply rules written by people' },
                {
                  title: 'Machine learning (ML)',
                  note: 'Learn patterns from examples',
                  highlight: true,
                  children: [
                    { title: 'Classical ML', note: 'A decision tree predicts a price range' },
                    {
                      title: 'Deep learning (DL)',
                      note: 'Learn using many layers of calculations',
                      highlight: true,
                      children: [
                        { title: 'Classification', note: 'Give a photo the label “cat”' },
                        {
                          title: 'Modern generative AI',
                          note: 'Create content from learned patterns',
                          highlight: true,
                          children: [
                            { title: 'Generative language models', note: 'Write “A cat sleeps on a blue chair”', highlight: true },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            caption: 'A model can belong to more than one box at once — modern generative language models sit inside AI, ML, and deep learning simultaneously.',
          },
          { type: 'h3', text: 'Three Everyday Examples of Generated Output' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Text generation — Turning a brief request into a clear email, explanation, or summary.',
              'Code generation — Producing a working Python helper from plain English instructions.',
              'Structured data — Extracting raw text into clean JSON such as {"name":"Asha", "city":"Pune"}.',
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: classifying an image vs generating a new image',
            blocks: [
              {
                type: 'p',
                text: 'Both tasks can use deep learning, yet only image creation is generative AI: classifying picks a fixed label and score, while generating produces brand-new pixels conditioned on your prompt.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Why does GenAI appear under deep learning?',
            blocks: [
              {
                type: 'p',
                text: 'Most modern text and image generators use deep neural networks. Deep learning describes how a model is built. Generative describes what it can do. The tree illustrates a common route. Older generative models can also work without deep networks, and one model can perform several tasks.',
              },
            ],
          },
        ],
      }
    ),
    makeBlogLesson(
      'genai-blog-gen-vs-disc',
      2,
      'How does generative AI differ from discriminative AI?',
      'Gen vs Discriminative',
      'Discriminative models learn decision boundaries or target values; generative models learn patterns to produce new outputs.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'Discriminative models learn to distinguish classes or predict target values from inputs (such as deciding whether an email is spam), whereas generative models learn patterns to produce new outputs.',
        leadParagraphs: [
          'Discriminative models focus on decision boundaries between existing labels or numeric values; generative models focus on creating new text, code, images, or audio.',
        ],
        table: {
          headers: ['Aspect', 'Generative', 'Discriminative'],
          rows: [
            ['Objective', 'Model data patterns or conditional outputs', 'Learn decision boundaries or target predictions'],
            ['Core question', '“What new content fits this input?”', '“Which label or value matches this input?”'],
            ['Probability modeled', 'Joint P(x, y) or conditional output P(x | y)', 'Conditional label P(y | x)'],
            ['Example', 'Generate an email reply', 'Classify email as spam'],
            ['Typical output', 'Text, image, audio or other content', 'Class label, score or numeric target'],
            ['Typical models', 'LLMs, diffusion models, VAEs, autoregressive decoders', 'Logistic regression, decision trees, XGBoost, CNN classifiers'],
            ['Evaluation metric', 'Groundedness, pass@k, perplexity, human review', 'Accuracy, precision, recall, F1, RMSE'],
          ],
        },
        bodyParagraphs: [
          'A generative language model can also perform classification by generating one of the permitted labels.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Real-World Side-by-Side Examples', id: 'gen-vs-disc-examples' },
          {
            type: 'table',
            headers: ['Scenario', 'Input', 'Discriminative AI', 'Generative AI'],
            rows: [
              ['Email inbox', 'Incoming message', 'Flag as Spam (0.97) or Important (0.03)', 'Draft a polite two-line reply'],
              ['CI/CD & Code review', 'Git pull request diff', 'Predict “low risk” vs “high risk” merge score', 'Write review comments and a unit test'],
              ['SRE incident triage', 'Server error logs', 'Classify severity as P1, P2, or P3', 'Summarize root cause and draft a status update'],
              ['Search & Support', 'Customer ticket', 'Route to Billing, Auth, or API team', 'Compose a step-by-step troubleshooting guide'],
              ['Images & Media', 'Product photo or brief', 'Label photo as “laptop” or “keyboard”', 'Create a new banner image from a text prompt'],
              ['Database & Pricing', 'Flat size, city & floor', 'Predict price as ₹82 lakh (regression)', 'Write a catchy listing description for the flat'],
            ],
          },
          { type: 'h3', text: 'Three Mental Models to Remember' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Discriminative (the Judge) — Draws a boundary between existing categories and outputs a label, probability, or number.',
              'Generative (the Creator) — Learns the structure of valid data and produces brand-new text, code, JSON, or media.',
              'Hybrid overlap — An LLM can imitate a classifier by outputting one allowed label such as "spam" or "not_spam".',
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: predicting a flat’s price vs writing its listing description',
            blocks: [
              {
                type: 'p',
                text: 'Predicting a numeric price from size, floor, and location is discriminative AI (regression). Writing a persuasive property description from those same facts is generative AI because it creates new text.',
              },
            ],
          },
        ],
      }
    ),
    makeBlogLesson(
      'genai-blog-what-is-llm',
      3,
      'What is a large language model?',
      'What Is an LLM',
      'A neural network trained on large amounts of tokenized data to model language patterns and predict successive tokens.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'A large language model (LLM) is a neural network trained on huge amounts of text and code so it can understand instructions and generate human-like language one token at a time.',
        leadParagraphs: [
          'Think of it like autocomplete on steroids. Your phone keyboard guesses the next word in a text message; an LLM looks at paragraphs of context and guesses the next word, symbol, or line of code so accurately that it can write summaries, answer questions, and debug software.',
          'It is called “large” for two reasons: it learns from massive datasets (books, docs, web pages, and code repositories), and it stores those learned patterns inside billions of adjustable numbers called parameters.',
        ],
        checklist: [
          {
            label: 'What it learns',
            body: 'Statistical patterns in sequences through large-scale training.',
          },
          {
            label: 'How it works',
            body: 'A decoder-only LLM predicts successive tokens from its context.',
          },
          {
            label: 'Where it fits',
            body: 'Chat, extraction, coding and summarization.',
          },
          {
            label: 'Interview nuance',
            body: 'More parameters do not automatically mean better task performance.',
          },
        ],
        diagram: {
          caption: 'A decoder-only LLM repeatedly maps sequence context into next-token probabilities.',
          steps: [
            { id: 'ctx', label: 'Context sequence', sublabel: 'tokens in window', detail: 'Prompt instructions, history, and docs tokenized into IDs.', tone: 'stone' },
            { id: 'net', label: 'Neural layers', sublabel: 'learned patterns', detail: 'Transformer blocks extract statistical relationships across tokens.', tone: 'sky' },
            { id: 'fit', label: 'Task output', sublabel: 'chat / code / extract', detail: 'Quality depends on data, tuning, and task fit—not parameter count alone.', tone: 'sage' },
          ],
        },
        richBlocks: [
          { type: 'h2', text: 'Four Everyday LLM Examples' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Chat & explanations — Explaining a Python traceback or HTTP 502 Bad Gateway error in plain English.',
              'Code generation — Turning a short request into a working SQL query, unit test, or FastAPI route.',
              'Summarization — Condensing a long pull request or incident log into three clear bullet points.',
              'Structured extraction — Pulling clean JSON like {"service":"auth", "status":502} from messy text.',
            ],
          },
          { type: 'h3', text: 'Watch One Reply Get Built Step by Step' },
          {
            type: 'flow',
            steps: ['Prompt + context', 'Score next tokens', 'Append & repeat', 'Final reply'],
            details: [
              'Your question, system instructions, and any retrieved documents are tokenized and placed into the context window.',
              'Transformer layers compute a probability score for every possible next token in the vocabulary.',
              'One token is picked, added to the end of the text, and fed right back in to predict the token after it.',
              'The loop stops once the model outputs an end-of-sequence token or hits your max length limit.',
            ],
          },
          { type: 'h3', text: 'LLM vs Small Model vs Chatbot' },
          {
            type: 'table',
            headers: ['Term', 'What it actually is', 'Example'],
            rows: [
              ['LLM (the engine)', 'A general-purpose neural network predicting tokens', 'GPT, Claude, Llama, Mistral models'],
              ['Specialist / Small model', 'A smaller, faster model tuned for one narrow task', 'Spam classifier, sentiment tagger, reranker'],
              ['Chatbot / AI app', 'A full product wrapping an LLM with UI, history & tools', 'Chat interface connected to search and docs'],
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: Is a chatbot the same thing as an LLM?',
            blocks: [
              {
                type: 'p',
                text: 'No. The LLM is just the prediction engine that generates tokens. A chatbot is the full application around it — storing conversation history, adding system instructions, rendering the UI, and optionally calling search or database tools.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Does a larger LLM always outperform a smaller one?',
            blocks: [
              {
                type: 'p',
                text: 'No. Data quality, instruction tuning, prompt design, and task fit often matter more than raw parameter count. A well-tuned smaller model can beat a larger model on focused tasks like JSON extraction, classification, or fast low-latency search.',
              },
            ],
          },
        ],
      }
    ),
    makeBlogLesson(
      'genai-blog-tokens',
      4,
      'What are tokens and why do they matter?',
      'Tokens & Budgets',
      'Tokens are the units a language model processes, shaping context capacity, inference cost, and latency.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'Tokens are the small pieces of text a language model reads, counts, and generates — usually whole common words, subword chunks, punctuation marks, or spaces depending on the tokenizer.',
        leadParagraphs: [
          'Think of a context window like a fixed-size desk and tokens like index cards. Every system instruction, chat message, retrieved document, and reply must share that desk. Once the desk is full, older cards fall off or the request fails.',
          'Because models process and bill by tokens (not words or characters), measuring exact token counts is one of the first habits of production AI engineering.',
        ],
        widget: 'token-budget',
        callout: {
          kind: 'worked',
          title: 'Token budget in practice',
          body: 'A prompt takes 2,000 tokens, retrieved evidence takes 3,000, and a response is allowed 1,000. The system must reserve at least 6,000 tokens for these components, plus any other instructions or history. Do not estimate tokens from word count alone.',
        },
        bodyParagraphs: [
          'Token counts determine how much content can fit into a context window and often influence inference cost and latency. Different tokenizers can produce different counts for exactly the same text.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Why Tokens Matter in Production' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Context window capacity — Everything sent in (system prompt, history, RAG chunks) plus output headroom must fit inside one limit.',
              'Cost & billing — Most API providers price input tokens and output tokens separately, with output tokens typically costing more.',
              'Latency & speed — More input tokens slow down time-to-first-token (prefill), and more output tokens extend total generation time.',
            ],
          },
          { type: 'h3', text: 'Rough Token Estimates (Always Measure Exactly!)' },
          {
            type: 'table',
            headers: ['Content type', 'Rough rule of thumb', 'Why it varies'],
            rows: [
              ['Plain English prose', '~100 tokens ≈ 75 words', 'Common words stay whole'],
              ['Python / JSON / SQL', 'Often 25–60% more tokens than prose', 'Braces, symbols, indentation & identifiers split'],
              ['Non-Latin scripts & emoji', 'Can cost 2×–4× more tokens', 'Fewer whole words in English-heavy vocabularies'],
              ['Chat message wrapper', '+3 to +6 overhead tokens per message', 'Hidden role & turn-boundary markers'],
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: Your input fills 7,900 of an 8,000-token window. What happens to a 500-token answer?',
            blocks: [
              {
                type: 'p',
                text: 'Only 100 tokens remain for output — so the reply gets cut off mid-sentence (or the API rejects the request if max_tokens exceeds remaining space). Always reserve output headroom before stuffing extra documents into the prompt.',
              },
            ],
          },
        ],
        code: {
          filename: 'token_budget.py',
          snippet: `from pydantic import BaseModel

class TokenBudget(BaseModel):
    window_limit: int
    prompt_tokens: int
    evidence_tokens: int
    output_reserve: int

def check_budget(budget: TokenBudget) -> int:
    required = budget.prompt_tokens + budget.evidence_tokens + budget.output_reserve
    return budget.window_limit - required

plan = TokenBudget(
    window_limit=8000,
    prompt_tokens=2000,
    evidence_tokens=3000,
    output_reserve=1000,
)
print(f"Remaining headroom: {check_budget(plan)} tokens")

# Expected Output:
# Remaining headroom: 2000 tokens`,
          note: 'Always measure with the exact tokenizer used by your target model rather than multiplying word counts.',
        },
        crossLink: {
          label: 'Live Tiktokenizer Playground',
          description: 'Type any prompt or code snippet and watch exact token counts across encodings.',
          lessonId: 'genai-m2-l3-tiktokenizer',
        },
      }
    ),
    makeBlogLesson(
      'genai-blog-tokenization',
      5,
      'What is tokenization?',
      'Tokenization',
      'Convert raw text into discrete subword units and numeric vocabulary IDs before embedding lookup.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'Tokenization converts raw text (words, punctuation, code, or symbols) into small reusable pieces called tokens and assigns each piece a numeric ID from the model’s fixed vocabulary.',
        leadParagraphs: [
          'Think of it like building with LEGO bricks. Instead of memorizing every possible castle as a single giant piece, a tokenizer keeps a vocabulary of common bricks (subwords like “un” + “availability”) and snaps them together to represent even brand-new words.',
          'LLMs never read letters directly — they only consume integer token IDs. Subword tokenization strikes the sweet spot between character-level (far too long) and word-level (vocabulary explodes with typos and rare terms).',
        ],
        diagram: {
          caption: 'Vocabulary compatibility is essential. The same text may split differently across tokenizers.',
          steps: [
            {
              id: 'raw',
              label: 'Raw text',
              sublabel: '"unavailability"',
              detail: 'Incoming strings arrive as characters and punctuation before entering the model.',
              tone: 'stone',
            },
            {
              id: 'tok',
              label: 'Subword tokenizer',
              sublabel: 'BPE / SentencePiece',
              detail: 'Splits rare or compound words into reusable subword pieces from a fixed vocabulary.',
              tone: 'sky',
            },
            {
              id: 'ids',
              label: 'Token IDs',
              sublabel: '[373, 98153]',
              detail: 'Maps each subword string to its integer index inside the model vocabulary (o200k_base).',
              tone: 'amber',
            },
            {
              id: 'emb',
              label: 'Embedding lookup',
              sublabel: 'vector per ID',
              detail: 'Looks up each ID row in the embedding matrix to enter the Transformer layers.',
              tone: 'lavender',
            },
          ],
        },
        bodyParagraphs: [
          'The model learns representations for these IDs. At inference time, the tokenizer and model must be compatible; using a different vocabulary can completely change the meaning of the input.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Real Tokenization Examples (o200k_base)' },
          {
            type: 'table',
            headers: ['Input text', 'Token pieces', 'Count', 'Token IDs'],
            rows: [
              ['"unavailability"', '["un", "availability"]', '2', '[373, 98153]'],
              ['"Hello world"', '["Hello", " world"]', '2', '[13225, 2375]'],
              ['"def retry():"', '["def", " retry", "():"]', '3', '[1314, 45364, 9442]'],
              ['"HTTP 502: Upstream timeout"', '["HTTP", " ", "502", ":", " Up", "stream", " timeout"]', '7', '[17893, 220, 32451, 25, 4686, 8598, 20451]'],
            ],
          },
          { type: 'h3', text: 'Three Tokenization Strategies Side by Side' },
          {
            type: 'table',
            headers: ['Approach', 'How it splits text', 'Strength', 'Trade-off'],
            rows: [
              ['Character-level', 'One token per letter/symbol', 'Tiny vocabulary, no unknown words', 'Very long sequences, slower compute'],
              ['Word-level', 'One token per dictionary word', 'Short sequences for common words', 'Huge vocabulary; fails on typos & code'],
              ['Subword (BPE / SentencePiece)', 'Common words whole; rare words split', 'Best balance for text & code', 'Leading spaces & non-English vary'],
            ],
          },
          { type: 'h3', text: 'Three Practical Gotchas' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Spaces are part of tokens — Notice " world" and " retry" include their leading space directly inside the token.',
              'Code & non-English cost more — Punctuation, digits, emojis, and non-Latin scripts often split into extra tokens, increasing cost and latency.',
              'Tokenizer mismatch breaks everything — Always pair a model with the exact tokenizer it was trained with; ID 373 in one vocabulary means something completely different in another.',
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: Can you encode a prompt with Tokenizer A and feed the IDs into Model B?',
            blocks: [
              {
                type: 'p',
                text: 'No. Token IDs are just lookup indices — like locker numbers. If Model B expects a different vocabulary table, the same ID points to a completely unrelated word piece and produces gibberish.',
              },
            ],
          },
        ],
        code: {
          filename: 'tokenize_demo.py',
          snippet: `import tiktoken

enc = tiktoken.get_encoding("o200k_base")
text = "unavailability"
ids = enc.encode(text)
pieces = [enc.decode([i]) for i in ids]
print({"pieces": pieces, "ids": ids, "count": len(ids)})

# Expected Output:
# {'pieces': ['un', 'availability'], 'ids': [373, 98153], 'count': 2}`,
          note: 'Install with pip install tiktoken. Use encoding_for_model(...) in production so counts match your exact model.',
        },
        crossLink: {
          label: 'Compare Tokenizer Encodings',
          description: 'See how different vocabularies split identical text into different token IDs.',
          lessonId: 'genai-m2-l5-compare-encodings',
        },
      }
    ),
    makeBlogLesson(
      'genai-blog-llm-embeddings',
      6,
      'What is an embedding in an LLM?',
      'Embeddings in LLMs',
      'Learned numerical vectors representing tokens internally or passages for semantic retrieval.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'An embedding is a learned list of numbers (a dense vector) that represents the meaning of a token, sentence, or document inside a continuous space.',
        leadParagraphs: [
          'Think of it like GPS coordinates for meaning. On a map, two coffee shops on the same street share nearly identical latitude and longitude. In embedding space, “password reset” and “OAuth token” point in nearly the same direction, while “button color” sits far away.',
          'Token IDs alone cannot do this: ID 500 is not “close in meaning” to ID 501 — they are just random roll numbers. Converting each ID into an embedding vector gives the LLM geometry it can actually calculate with.',
        ],
        table: {
          headers: ['Representation', 'Token embedding', 'Document embedding'],
          rows: [
            ['Input', 'Token ID or contextual token representation', 'Sentence or passage'],
            ['Output', 'Vector per token (contextualized in later layers)', 'Typically one vector per passage'],
            ['Purpose', 'Internal model representation', 'Semantic retrieval or clustering'],
          ],
        },
        bodyParagraphs: [
          'Token embeddings and document embeddings serve related but distinct purposes.',
        ],
        richBlocks: [
          { type: 'h2', text: 'How Token IDs Become Embeddings' },
          {
            type: 'flow',
            steps: ['Token ID', 'Lookup row', 'Static vector', 'Contextual vector'],
            details: [
              'The tokenizer outputs an integer ID — e.g. 373 for "un" and 98153 for "availability".',
              'The model indexes that exact row inside a giant learned embedding table (shape: vocab_size × d_model).',
              'It retrieves a fixed-length vector of floats representing that token before seeing neighbors.',
              'Positional info is added, then Transformer attention layers blend context so each token reflects the full sentence.',
            ],
          },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Step 1 — Integer ID (no meaning yet) — Text enters as dictionary IDs like [373, 98153]. On their own, those numbers carry zero similarity.',
              'Step 2 — Matrix row lookup — Rather than multiplying a massive one-hot array full of zeros, PyTorch simply fetches row k from the embedding table (nn.Embedding).',
              'Step 3 — Add position signal — Because “dog chased user” ≠ “user chased dog”, positional encoding (or RoPE) marks where each token sits.',
              'Step 4 — Blend with neighbors — Self-attention layers update every vector using surrounding words, turning “bank” into either river bank or financial bank.',
            ],
          },
          {
            type: 'table',
            headers: ['Stage', 'Example shape (5 tokens)', 'What it holds'],
            rows: [
              ['Token IDs', '(5,)', 'Five integers from the vocabulary'],
              ['Embedding table (weights)', '(200,000 × 4,096)', 'One learned row per vocabulary token'],
              ['Lookup output', '(5 × 4,096)', 'One static vector per input token'],
              ['After Transformer layers', '(5 × 4,096)', 'Context-aware vectors ready to predict the next token'],
            ],
          },
          {
            type: 'p',
            text: 'Note — Why row lookup beats one-hot encoding: A one-hot vector for a 200,000-token vocabulary stores 199,999 zeros and a single 1 — huge waste and zero concept of similarity. Fetching row k directly is instant in memory and lets training adjust every dimension smoothly.',
          },
          { type: 'h3', text: 'Concrete Example: Meaning as Coordinates' },
          {
            type: 'table',
            headers: ['Text', 'Toy vector [auth, db, ui]', 'Cosine similarity to "password reset"'],
            rows: [
              ['"password reset"', '[0.95, 0.15, 0.05]', '1.000 (same text)'],
              ['"OAuth token"', '[0.92, 0.18, 0.08]', '0.999 (very close meaning)'],
              ['"button color"', '[0.05, 0.10, 0.96]', '0.119 (unrelated topic)'],
            ],
          },
          { type: 'h3', text: 'Key Distinctions to Remember' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Token embedding (inside the LLM) — Gives every token its own vector that changes across layers based on surrounding context.',
              'Document embedding (for RAG search) — Compresses an entire chunk or question into one vector so vector databases can find similar passages fast.',
              'Incompatible vector spaces — Vectors from two different embedding models cannot be compared directly; always use the exact same model for indexing and querying.',
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: If token ID 500 is “cat” and 501 is “dog”, are they close because 500 is next to 501?',
            blocks: [
              {
                type: 'p',
                text: 'No. Token IDs are arbitrary dictionary positions with zero semantic ordering. Similarity only appears after mapping those IDs to learned embedding vectors.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Can you query a vector database with a different embedding model than the one used to index it?',
            blocks: [
              {
                type: 'p',
                text: 'No. Each embedding model defines its own coordinate system and dimensions. Comparing vectors from Model A against Model B is meaningless — you must re-index stored documents whenever you switch embedding models.',
              },
            ],
          },
        ],
        code: {
          filename: 'llm_embedding_lookup.py',
          snippet: `import math

def cosine(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    return round(dot / (math.hypot(*a) * math.hypot(*b)), 3)

pw_reset = [0.95, 0.15, 0.05]
oauth_tok = [0.92, 0.18, 0.08]
btn_color = [0.05, 0.10, 0.96]

print("password vs OAuth:", cosine(pw_reset, oauth_tok))
print("password vs button:", cosine(pw_reset, btn_color))

# Expected Output:
# password vs OAuth: 0.999
# password vs button: 0.119`,
          note: 'Real LLMs use hundreds to thousands of learned floating-point dimensions per vector instead of 3 hand-picked axes.',
        },
        crossLink: {
          label: 'Explore Embeddings & Vector Space',
          description: 'See how sparse vs dense vectors behave in semantic search.',
          lessonId: 'genai-m3-l1-sparse-vs-dense',
        },
      }
    ),
    makeBlogLesson(
      'genai-blog-autoregressive',
      7,
      'What is autoregressive text generation?',
      'Autoregressive Gen',
      'Predict one token conditioned on all previous tokens, append it, and repeat until a stop condition fires.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'Autoregressive generation builds an answer one single token at a time: predict the next token, stick it onto the end of the sequence, and feed the longer sequence right back in to predict the token after that.',
        leadParagraphs: [
          'The word “autoregressive” literally means predicting the next value from your own previous outputs. Think of typing on a keyboard where every word you pick immediately influences what autocomplete suggests next.',
          'Every reply from a standard decoder-only LLM (chat, code, JSON, summaries) is produced by repeating this exact loop until a stop condition fires.',
        ],
        diagram: {
          caption: 'If the stopping condition is not met, the newly extended sequence becomes the input for the next step.',
          steps: [
            {
              id: 'prompt',
              label: 'Prompt',
              sublabel: 'initial tokens',
              detail: 'The starting sequence of system instructions, history, and user query.',
              tone: 'stone',
            },
            {
              id: 'predict',
              label: 'Predict token',
              sublabel: 'next-token dist',
              detail: 'Forward pass outputs probabilities over the vocabulary for the next single position.',
              tone: 'sky',
            },
            {
              id: 'append',
              label: 'Append token',
              sublabel: 'extend sequence',
              detail: 'The chosen token joins the sequence and conditions every step that follows.',
              tone: 'amber',
            },
            {
              id: 'stop',
              label: 'Stop check',
              sublabel: '<EOS> or max_tok',
              detail: 'Terminates on end-of-sequence token, stop string, or max output budget.',
              tone: 'lavender',
            },
          ],
          loopBack: {
            fromIndex: 3,
            toIndex: 0,
            label: 'repeat if needed',
          },
        },
        widget: 'autoregressive-loop',
        bodyParagraphs: [
          'This is why longer responses typically require more decoding time. Unlike training, where many positions can be processed in parallel under causal masking, standard inference must respect the sequential dependency of generation.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Step-by-Step Trace of One Reply' },
          {
            type: 'table',
            headers: ['Decode step', 'Sequence fed in', 'Picked next token', 'Stop?'],
            rows: [
              ['1', '"HTTP 502 means"', '" bad"', 'No'],
              ['2', '"HTTP 502 means bad"', '" gateway"', 'No'],
              ['3', '"HTTP 502 means bad gateway"', '"."', 'No'],
              ['4', '"HTTP 502 means bad gateway."', '"<EOS>"', 'Yes — stop'],
            ],
          },
          { type: 'h3', text: 'Training vs Inference (Why Decoding Feels Slower)' },
          {
            type: 'table',
            headers: ['Aspect', 'Training (Teacher Forcing)', 'Inference (Decoding)'],
            rows: [
              ['Future tokens known?', 'Yes — full target text is already available', 'No — each token must be generated first'],
              ['Parallelism', 'All positions scored in parallel (causal mask)', 'One new token per forward step'],
              ['Speed optimization', 'Batched GPU matrix multiplies', 'KV cache reuses past keys/values'],
            ],
          },
          { type: 'h3', text: 'Three Ways the Loop Stops' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              '<EOS> end token — The model outputs its special stop token to signal the answer is complete.',
              'max_tokens cap — Your API parameter halts generation once the output budget is reached (useful for cost safety).',
              'Stop sequence — A custom marker like "END" or "\\n\\n" cuts off generation as soon as it appears.',
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: Why can’t a standard LLM write all 100 output tokens in one single step?',
            blocks: [
              {
                type: 'p',
                text: 'Because token #2 depends on whichever token was actually chosen for position #1 (and so on). With sampling or greedy choices, later positions cannot be conditioned on earlier outputs until those outputs exist.',
              },
            ],
          },
        ],
        code: {
          filename: 'autoregressive_demo.py',
          snippet: `next_token = {
    "HTTP 502 means": " bad",
    "HTTP 502 means bad": " gateway",
    "HTTP 502 means bad gateway": ".",
    "HTTP 502 means bad gateway.": "<EOS>",
}

seq = "HTTP 502 means"
for step in range(1, 6):
    tok = next_token.get(seq, "<EOS>")
    print(f"Step {step}: picked {tok!r}")
    if tok == "<EOS>":
        break
    seq += tok
print("Final:", seq)

# Expected Output:
# Step 1: picked ' bad'
# Step 2: picked ' gateway'
# Step 3: picked '.'
# Step 4: picked '<EOS>'
# Final: HTTP 502 means bad gateway.`,
          note: 'Real decoders run the Transformer forward pass with a KV cache instead of a dictionary lookup.',
        },
      }
    ),
    makeBlogLesson(
      'genai-blog-parameters',
      8,
      'What are model parameters?',
      'Model Parameters',
      'Distinguish learned weights and biases updated by an optimizer from engineer-configured hyperparameters.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'Parameters are the learned internal numbers (weights and biases) stored inside a neural network and adjusted during training to reduce prediction errors.',
        leadParagraphs: [
          'Think of a giant music studio mixing board. Parameters are the thousands or billions of dials that the training optimizer tunes automatically from data. Hyperparameters are the settings you, the engineer, choose beforehand — like learning rate, batch size, or inference temperature.',
          'When people say an LLM is “7B” or “70B”, they mean it has roughly 7 billion or 70 billion learned parameters — which directly impacts memory needed to host it, inference speed, and deployment cost.',
        ],
        table: {
          headers: ['Component', 'Parameters', 'Hyperparameters'],
          rows: [
            ['Meaning', 'Learned values (weights, biases)', 'Chosen settings controlling training or decoding'],
            ['Example', 'Attention projection matrix', 'Learning rate, temperature'],
            ['Change', 'Optimizer adjusts during training', 'Configured by the engineer'],
          ],
        },
        bodyParagraphs: [
          'Parameters should not be confused with configurable inference hyperparameters.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Where Parameters Live Inside an LLM' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Embedding table — One learned row vector for every token in the vocabulary (e.g. vocab_size × d_model).',
              'Attention matrices (Q, K, V, O) — Learned linear projections deciding which earlier tokens to attend to.',
              'Feed-forward layers (MLP) — The largest share of parameters in most Transformers, transforming representations at each position.',
              'Layer norms & output head — Small scaling factors and the final projection scoring every vocabulary token.',
            ],
          },
          { type: 'h3', text: 'Rough Memory Rule for Model Sizes' },
          {
            type: 'table',
            headers: ['Model size', 'Raw weights at FP16 (2 bytes)', 'Raw weights at 4-bit (~0.55 bytes)', 'Typical fit'],
            rows: [
              ['3B parameters', '~6 GB', '~1.7 GB', 'Laptop / edge device'],
              ['8B parameters', '~16 GB', '~4.4 GB', 'Single consumer GPU / Mac'],
              ['70B parameters', '~140 GB', '~38.5 GB', 'Multi-GPU server'],
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: Is temperature = 0.2 a parameter or a hyperparameter?',
            blocks: [
              {
                type: 'p',
                text: 'A hyperparameter. You configure temperature manually before inference to control sampling randomness — the training optimizer never learns or stores it as a model weight.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Does a 70B model always require 140 GB of GPU memory?',
            blocks: [
              {
                type: 'p',
                text: 'Only raw FP16 weights take ~140 GB (2 bytes × 70B). Quantization (e.g. 4-bit) shrinks weights dramatically (~38–42 GB), though real serving also needs extra memory for the KV cache, activations, and batching.',
              },
            ],
          },
        ],
        code: {
          filename: 'count_params.py',
          snippet: `def estimate_gb(params_billion: float, bytes_per_param: float) -> float:
    return round(params_billion * bytes_per_param, 1)

print("8B @ FP16:", estimate_gb(8, 2.0), "GB")
print("8B @ 4-bit:", estimate_gb(8, 0.55), "GB")
print("70B @ FP16:", estimate_gb(70, 2.0), "GB")

# Expected Output:
# 8B @ FP16: 16.0 GB
# 8B @ 4-bit: 4.4 GB
# 70B @ FP16: 140.0 GB`,
          note: 'Always add headroom for KV cache and runtime buffers on top of raw weight size.',
        },
      }
    ),
    makeBlogLesson(
      'genai-blog-training-vs-inference',
      9,
      'What is the difference between training and inference?',
      'Training vs Inference',
      'Training computes gradients to update weights; inference runs forward passes with frozen weights.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'Training is when a model learns from examples by updating its weights; inference is when you run that already-trained model with frozen weights to answer new requests.',
        leadParagraphs: [
          'Think of studying for an exam vs taking the exam. During training (studying), you check your answers, measure your mistakes, and adjust what you know. During inference (the exam), your knowledge is locked — you simply apply it to answer fresh questions.',
          'Crucially, pasting documents into a chat prompt (like in RAG) happens purely at inference time. It helps answer that single question without changing a single parameter inside the model.',
        ],
        table: {
          headers: ['Aspect', 'Training', 'Inference'],
          rows: [
            ['Objective', 'Learn or adapt weights', 'Use learned weights'],
            ['Computation', 'Forward pass, gradients, updates', 'Forward pass and possibly token decoding'],
            ['Example', 'Fine-tune a support model', 'Answer a customer query'],
          ],
        },
        bodyParagraphs: [
          'An application can provide external context or conversation history during inference without actually teaching the model through parameter updates.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Inference Lifecycle (Weights Stay Frozen)' },
          {
            type: 'flow',
            steps: ['Prompt arrives', 'Forward pass', 'Decode tokens', 'Reply sent'],
            details: [
              'User query, instructions, and retrieved docs are tokenized inside the context window.',
              'Frozen weights compute logits across the layers — zero gradients, zero backprop.',
              'Tokens are selected one by one using decoding settings (temperature, top-p, max_tokens).',
              'Once the request finishes, the model forgets that prompt unless your app stores chat history.',
            ],
          },
          { type: 'h3', text: 'Context vs Fine-Tuning vs Pre-Training' },
          {
            type: 'table',
            headers: ['Approach', 'Updates weights?', 'Typical compute cost', 'Best for'],
            rows: [
              ['Prompting / RAG', 'No (inference only)', 'Very low', 'Fresh facts, citations, quick iteration'],
              ['LoRA / Fine-tuning', 'Yes (small subset or full)', 'Medium', 'Consistent style, format, or narrow skill'],
              ['Pre-training', 'Yes (from scratch)', 'Massive', 'Building a new foundation model'],
            ],
          },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'No memory in weights — A chat app remembers your last turn only because your code resends the conversation history on every inference call.',
              'Training needs far more VRAM — Storing gradients and optimizer states multiplies memory usage compared to inference.',
              'Latency matters at inference — Users wait live for tokens, so serving optimizes throughput with batching, quantization, and KV caching.',
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: If you paste a company handbook into a chat prompt, did the model permanently learn it?',
            blocks: [
              {
                type: 'p',
                text: 'No. That happens strictly at inference time — weights remain frozen. Remove the handbook from the next request and the model will no longer have access to it.',
              },
            ],
          },
        ],
        code: {
          filename: 'train_vs_infer.py',
          snippet: `# Training step: adjust weight using error
x, y, w, lr = 2.0, 6.0, 1.0, 0.1
loss = (w * x - y) ** 2
grad = 2 * x * (w * x - y)
w = round(w - lr * grad, 2)
print(f"After training step -> w={w}, prev_loss={loss}")

# Inference step: weight stays frozen
pred = round(w * 3.0, 2)
print(f"Inference on x=3 -> pred={pred}, w still={w}")

# Expected Output:
# After training step -> w=2.6, prev_loss=16.0
# Inference on x=3 -> pred=7.8, w still=2.6`,
          note: 'Notice inference reads w without modifying it; only training applies optimizer updates.',
        },
      }
    ),
    makeBlogLesson(
      'genai-blog-hallucinations',
      10,
      'Why do LLMs hallucinate?',
      'Why LLMs Hallucinate',
      'Next-token training rewards plausible language rather than automatic factual verification.',
      {
        sectionLabel: 'LLM Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'An LLM hallucinates when it generates a fluent, confident statement that is factually wrong, outdated, or unsupported by its input — because its job is to predict plausible next tokens, not to check truth.',
        leadParagraphs: [
          'Think of a talented improv actor who hates saying “I don’t know”. Hand them an incomplete script and they will smoothly invent a convincing detail to keep the scene moving. LLMs behave the same way when evidence is missing.',
          'You cannot fix hallucinations by simply asking the model to “try harder”. Reliable systems reduce them through engineering: grounding answers in real sources, verifying tool outputs, and explicitly permitting abstention.',
        ],
        checklist: [
          {
            label: 'Why it happens',
            body: 'The next-token objective rewards plausible language, not automatic verification.',
          },
          {
            label: 'When it is worse',
            body: 'Missing evidence, ambiguous questions or changed facts.',
          },
          {
            label: 'Mitigation',
            body: 'Retrieve authorized sources, verify tool results and allow uncertainty.',
          },
          {
            label: 'Failure to avoid',
            body: 'A fluent response may still be false, even if it includes citations.',
          },
        ],
        diagram: {
          caption: 'Reduce hallucinations by grounding answers in authorized sources and allowing clean abstention.',
          steps: [
            { id: 'ask', label: 'Question arrives', sublabel: 'check ambiguity', detail: 'Vague or changed-fact questions carry higher hallucination risk.', tone: 'stone' },
            { id: 'ret', label: 'Retrieve & verify', sublabel: 'authorized docs', detail: 'Pull supporting passages or verify tool results before answering.', tone: 'sky' },
            { id: 'gate', label: 'Abstain option', sublabel: 'if missing', detail: 'Allow uncertainty instead of inventing a fluent but false answer.', tone: 'amber' },
          ],
        },
        richBlocks: [
          { type: 'h2', text: 'Four Common Triggers' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Missing evidence — Asking about private company rules or undocumented APIs the model has never seen.',
              'Outdated knowledge — Asking about live prices, breaking changes, or today’s build status after training cutoff.',
              'Ambiguous questions — Underspecified prompts let the model fill gaps with the most statistically common guess.',
              'Pressure to answer — Without permission to say “unknown”, the model invents a plausible-sounding reply.',
            ],
          },
          { type: 'h3', text: 'Engineering Mitigations Side by Side' },
          {
            type: 'table',
            headers: ['Problem', 'Engineering fix', 'What it achieves'],
            rows: [
              ['Missing internal docs', 'RAG with exact chunk citations', 'Grounds the model in verified text'],
              ['Live / changing data', 'Tool calls & SQL queries', 'Pulls real-time facts instead of guessing'],
              ['Unsupported claims', 'Explicit abstention prompt + verifier', 'Returns “not found” when evidence is absent'],
              ['Broken citations or format', 'Automated evals & schema checks', 'Catches unsupported details before users see them'],
            ],
          },
          {
            type: 'details',
            summary: 'Quick check: If an LLM includes a link or citation, does that guarantee the answer is true?',
            blocks: [
              {
                type: 'p',
                text: 'No. A model can cite a real document ID while misstating its condition, or even fabricate a URL that looks real. Always verify that the quoted source actually supports the claim.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Does setting temperature = 0 eliminate hallucinations?',
            blocks: [
              {
                type: 'p',
                text: 'No. Temperature = 0 simply makes the output repeatable by always picking the highest-scoring token. If the model lacks evidence or learned an outdated pattern, the top-scoring continuation can still be confidently wrong.',
              },
            ],
          },
        ],
      }
    ),
  ],
};
