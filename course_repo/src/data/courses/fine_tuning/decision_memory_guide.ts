import type { Module } from '../../../types/course';

export const ftDecisionMemoryModule: Module = {
  id: "ft-decision-memory",
  order: 4,
  title: "Fine-Tuning vs Prompting vs RAG",
  shortTitle: "When to Fine-Tune",
  description: "Decide whether to change the prompt, the documents, or the weights \u2014 and understand why quantization shrinks memory without changing model behavior.",
  tone: "amber",
  lessons: [
    {
      id: "ft-prompt-rag-weights-memory",
      moduleId: "ft-decision-memory",
      order: 1,
      title: "What is fine-tuning?",
      shortTitle: "Fine-Tuning & Memory",
      duration: "4 min read",
      tagline: "Writing descriptions, prompt vs documents vs weights, and quantization memory math.",
      analogy: { title: "When to Fine-Tune", body: "Writing descriptions, prompt vs documents vs weights, and quantization memory math." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for Fine-Tuning & Memory", options: ['Read complete'], correctIndex: 0, explanation: "Writing descriptions, prompt vs documents vs weights, and quantization memory math." },
      blogDoc: {
        sectionLabel: "When to Fine-Tune",
        difficulty: "Intermediate",
        readTime: "4 min read",
        leadParagraphs: [],
        richBlocks: [
  {
    "type": "p",
    "text": "Fine-tuning means giving a trained model more training examples to improve a particular skill or behaviour."
  },
  {
    "type": "flow",
    "steps": [
      "Existing model",
      "Examples",
      "Update weights",
      "Adapted model"
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Writing descriptions"
  },
  {
    "type": "p",
    "text": "A store wants every description to use a short headline and two benefit bullets."
  },
  {
    "type": "p",
    "text": "Try giving the model examples first. If the format still varies, train on approved descriptions and measure results on unseen products."
  },
  {
    "type": "bars",
    "title": "Raw weight memory in GB",
    "items": [
      {
        "label": "16-bit · 6",
        "pct": 100.0
      },
      {
        "label": "8-bit · 3",
        "pct": 50.0
      },
      {
        "label": "4-bit · 1.5",
        "pct": 25.0
      }
    ],
    "caption": "For three billion parameters, halving the bits halves raw weight memory. Running the model requires extra memory."
  },
  {
    "type": "h2",
    "text": "11.2 Should you change the prompt, the documents or the weights?",
    "id": "p11-s2"
  },
  {
    "type": "p",
    "text": "A shop assistant has two problems. It quotes last month’s prices and writes long paragraphs when the shop wants two bullet points. These failures have different causes."
  },
  {
    "type": "p",
    "text": "Prices change often. Look up the current catalogue entry at answer time and include its date. For formatting, first show a short example of a good response. Measure how often the model follows it on new products."
  },
  {
    "type": "p",
    "text": "If the format remains inconsistent, collect approved examples and keep a separate group for evaluation. Fine-tuning changes learned parameters. LoRA learns a smaller set of changes that are combined with the original model. This can reduce the amount of training work."
  },
  {
    "type": "h3",
    "text": "11.3 Is reducing memory the same as teaching new behaviour?"
  },
  {
    "type": "p",
    "text": "No. Quantisation stores numbers at lower precision. Think of rounding 3.14159 to 3.14. It saves space but loses detail. Check output quality and actual memory use after conversion."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p11-s3"
  },
  {
    "type": "list",
    "ordered": false,
    "items": [
      "Changing facts → Update the searchable catalogue when books arrive.",
      "Repeated style → If a consistent short catalogue description still fails after examples, consider fine-tuning on approved descriptions.",
      "Image input → A scanned timetable has “Sunday” above “Closed”. Reading only the word Closed loses the column heading."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p11-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "When would you choose RAG over fine-tuning?",
    "blocks": [
      {
        "type": "p",
        "text": "Choose retrieval for frequently changing information such as a price list. Consider fine-tuning for repeated behaviour such as following a specialist writing style."
      }
    ]
  },
  {
    "type": "details",
    "summary": "What does multimodal mean?",
    "blocks": [
      {
        "type": "p",
        "text": "A multimodal model can work with multiple kinds of data. For example, it can read a photo of a menu and answer a written question about the dishes."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Estimate raw weight memory for 7 billion parameters at 4 bits. Would this alone prove the model fits on an 8 GB laptop?",
    "blocks": [
      {
        "type": "p",
        "text": "3.5 GB. You also need room for the operating system, runtime, quantisation metadata, working buffers and context cache. Measure actual usage with a small context first."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p11-s5"
  },
  {
    "type": "p",
    "text": "Shorten a sentence Replace outdated opening hours Calculate a date"
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p11-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "Fine-tuning continues training from an existing model. Supervised fine-tuning uses curated input and desired-output pairs. LoRA learns small low-rank updates to selected weights while keeping the original weights frozen. Compare against a good prompt on unseen examples."
      },
      {
        "type": "p",
        "text": "Quantisation represents numbers with fewer bits to reduce memory use. A rough raw weight estimate is parameter count × bits / 8 bytes. Running a model also needs memory for working data and cached attention keys and values."
      },
      {
        "type": "p",
        "text": "Multimodal models work across forms such as text, images or audio. For scanned documents, compare optical character recognition (OCR) plus text retrieval with a vision-language model that can interpret the page layout. Many image generators use diffusion, learning to remove noise in stages."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "def raw_gb(billions, bits):\n    return billions * bits / 8\nfor bits in [16,8,4]:\n    print(bits, \"bits →\", raw_gb(3,bits), \"decimal GB of weights\")"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "16 bits → 6.0 decimal GB of weights\n8 bits → 3.0 decimal GB of weights\n4 bits → 1.5 decimal GB of weights"
          }
        ]
      },
      {
        "type": "p",
        "text": "Estimate raw weight memory for 7 billion parameters at 4 bits. Would this alone prove the model fits on an 8 GB laptop? Check your reasoning3.5 GB. You also need room for the operating system, runtime, quantisation metadata, working buffers and context cache. Measure actual usage with a small context first."
      }
    ]
  }
],
      },
    }
  ],
};
