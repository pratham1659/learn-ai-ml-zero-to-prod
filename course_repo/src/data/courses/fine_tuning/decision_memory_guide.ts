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
        readTime: "5 min read",
        leadParagraphs: [
          "Fine-tuning takes a model that has already been trained and runs extra training on curated examples so it learns a repeatable style, format, or specialized skill.",
          "Think of hiring a smart graduate and giving them an on-the-job apprenticeship. They already understand language; fine-tuning teaches them your team’s exact conventions and phrasing when prompting alone hits a ceiling.",
          "Before reaching for fine-tuning, always try prompting + few-shot examples first — and use RAG instead whenever the underlying facts change frequently.",
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "Existing model",
      "Examples",
      "Update weights",
      "Adapted model"
    ],
    "details": [
      "Start from a capable pre-trained or instruction-tuned base model.",
      "Curate high-quality (input, desired_output) pairs plus a held-out evaluation set.",
      "Supervised fine-tuning (or LoRA) adjusts weights to reduce error on your examples.",
      "Benchmark the adapted model against your prompted baseline on unseen inputs before shipping."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Writing descriptions"
  },
  {
    "type": "p",
    "text": "Prompt — A store wants every description to use a short headline and two benefit bullets."
  },
  {
    "type": "p",
    "text": "Output — Try giving the model examples first. If the format still varies, train on approved descriptions and measure results on unseen products."
  },
  {
    "type": "bars",
    "title": "Raw weight memory in GB (3B model)",
    "items": [
      {
        "label": "16-bit · 6.0 GB",
        "pct": 100.0
      },
      {
        "label": "8-bit · 3.0 GB",
        "pct": 50.0
      },
      {
        "label": "4-bit · 1.5 GB",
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
    "text": "A shop assistant has two problems: it quotes last month’s prices and writes long paragraphs when the shop wants two bullets. Each failure calls for a different tool:"
  },
  {
    "type": "table",
    "headers": [
      "Approach",
      "What changes?",
      "Best for",
      "Not meant for"
    ],
    "rows": [
      [
        "Prompting / Few-shot",
        "Instructions & examples in context",
        "Fast iteration, formatting, quick tests",
        "Large changing knowledge bases"
      ],
      [
        "RAG (Retrieval)",
        "Searchable document index",
        "Frequently changing facts, citations",
        "Teaching a brand-new output style"
      ],
      [
        "Fine-tuning / LoRA",
        "Model weights (full or small adapters)",
        "Consistent tone, structure, narrow skill",
        "Live prices, schedules, or daily updates"
      ],
      [
        "Quantization",
        "Numeric precision (16 → 8 → 4-bit)",
        "Shrinking memory & speeding serving",
        "Teaching new facts or behavior"
      ]
    ]
  },
  {
    "type": "h3",
    "text": "11.3 Is reducing memory the same as teaching new behaviour?"
  },
  {
    "type": "p",
    "text": "Note — Quantization ≠ Fine-tuning: Quantization stores existing weights using fewer bits — like rounding 3.14159 to 3.14. It cuts memory sharply (LoRA helps with training memory too), but loses slight precision and teaches nothing new. Always re-evaluate output quality after quantizing."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p11-s3"
  },
  {
    "type": "list",
    "variant": "cards",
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
    "type": "details",
    "summary": "Quick check: Which task is the best candidate for fine-tuning? (Shortening a sentence consistently, replacing outdated hours, or calculating a date)",
    "blocks": [
      {
        "type": "p",
        "text": "Consistently shortening/formatting sentences in a specific style. Use RAG for changing opening hours, and use a plain Python tool for date calculations."
      }
    ]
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
        "type": "details",
        "summary": "Quick recap — Estimate raw weight memory for 7 billion parameters at 4 bits. Would this alone prove the model fits on an 8 GB laptop?",
        "blocks": [
          {
            "type": "p",
            "text": "3.5 GB. You also need room for the operating system, runtime, quantisation metadata, working buffers and context cache. Measure actual usage with a small context first."
          }
        ]
      }
    ]
  }
],
      },
    }
  ],
};
