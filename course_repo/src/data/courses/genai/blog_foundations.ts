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
        leadParagraphs: [
          'Generative AI refers to models that learn patterns from training data and produce new content such as text, images, code, or audio. Instead of only assigning a label to an input, these models generate outputs conditioned on a prompt or other input.',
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
        leadParagraphs: [
          'Discriminative models learn to distinguish classes or predict target values from inputs, such as deciding whether an email is spam.',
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
        leadParagraphs: [
          'A large language model (LLM) is a neural network trained on huge amounts of text and code so it can understand instructions and generate human-like language one token at a time.',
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
        readTime: '3 min read',
        leadParagraphs: [
          'Tokens are the units a language model processes, usually words, word fragments, punctuation, or bytes depending on the tokenizer. A sentence becomes a sequence of token IDs before entering the model.',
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
        readTime: '2 min read',
        leadParagraphs: [
          'Tokenization converts raw text into discrete units and maps those units to numeric IDs from a vocabulary. Subword approaches split unfamiliar words into smaller reusable pieces instead of requiring every possible word to exist in the vocabulary.',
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
              sublabel: '[359, 4120, 198]',
              detail: 'Maps each subword string to its integer index inside the model vocabulary.',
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
        readTime: '2 min read',
        leadParagraphs: [
          'An embedding is a learned numerical vector that represents a token or another input in a continuous space.',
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
        readTime: '3 min read',
        leadParagraphs: [
          'Autoregressive generation predicts one new token conditioned on the prompt and previously generated tokens. The selected token is appended to the sequence, and the process repeats until a stopping condition is reached.',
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
        readTime: '2 min read',
        leadParagraphs: [
          'Parameters are learned numerical values, such as weights in linear layers and embedding matrices, adjusted during training to reduce the model’s loss.',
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
        readTime: '2 min read',
        leadParagraphs: [
          'Training adjusts model parameters by evaluating a loss function, computing gradients, and applying optimizer updates to examples.',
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
        readTime: '2 min read',
        leadParagraphs: [
          'LLMs generate plausible continuations based on learned patterns rather than directly verifying every statement against reality.',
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
      }
    ),
  ],
};
