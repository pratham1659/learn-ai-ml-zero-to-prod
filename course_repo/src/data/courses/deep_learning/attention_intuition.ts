import type { Module } from '../../../types/course';

export const dlAttentionIntuitionModule: Module = {
  id: "dl-attention-intuition",
  order: 3,
  title: "Attention & Causal Masking Walkthrough",
  shortTitle: "Attention Intuition",
  description: "Understand context disambiguation (\"bank\"), how attention weights connect words, and why causal decoders mask future tokens \u2014 with worked math, Python code, and Q&A.",
  tone: "lavender",
  lessons: [
    {
      id: "dl-bank-and-causal-mask",
      moduleId: "dl-attention-intuition",
      order: 1,
      title: "What is attention?",
      shortTitle: "Attention & Masking",
      duration: "4 min read",
      tagline: "Understanding \"bank\", connecting words with softmax scores, and decoder causal masking.",
      analogy: { title: "Attention Intuition", body: "Understanding \"bank\", connecting words with softmax scores, and decoder causal masking." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for Attention & Masking", options: ['Read complete'], correctIndex: 0, explanation: "Understanding \"bank\", connecting words with softmax scores, and decoder causal masking." },
      blogDoc: {
        sectionLabel: "Attention Intuition",
        difficulty: "Beginner\u2013Intermediate",
        readTime: "5 min read",
        leadParagraphs: [
          "Attention is the mechanism that lets a model look at every allowed word in a sentence and decide how much weight to give each one when figuring out what the current word means.",
          "Think of reading with a highlighter. When you see the word “bank” in “She caught a fish by the bank,” your eyes immediately highlight “fish” — not “the” or “by”. Attention teaches neural networks to do that exact dynamic spotlighting mathematically.",
          "By repeating this across many layers and parallel heads, Transformers resolve pronouns, track long-range context, and understand code dependencies far better than fixed-window models.",
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "Earlier words",
      "Relevance scores",
      "Weighted mix",
      "Meaning in context"
    ],
    "details": [
      "Each token carries its own embedding vector plus position info (query, key, and value).",
      "The current token’s Query compares against every allowed token’s Key to compute dot-product match scores.",
      "Softmax turns those scores into percentages summing to 100% — stronger matches dominate the mix.",
      "Multiply each Value by its percentage and sum them up to produce a context-aware representation."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Understanding “bank”"
  },
  {
    "type": "p",
    "text": "Prompt — Read “She caught a fish by the bank.” Which earlier word helps explain bank?"
  },
  {
    "type": "p",
    "text": "Output — Fish suggests a riverbank. In “She deposited cash at the bank”, cash suggests a financial institution."
  },
  {
    "type": "bars",
    "title": "Attention share in percent",
    "items": [
      {
        "label": "First position · 88.1%",
        "pct": 100.0
      },
      {
        "label": "Second position · 11.9%",
        "pct": 13.5
      }
    ],
    "caption": "The first position contributes more to the mix. These are the two scores from the Python lab after softmax."
  },
  {
    "type": "h2",
    "text": "6.2 How does attention connect words?",
    "id": "p6-s2"
  },
  {
    "type": "p",
    "text": "Read “The trophy would not fit into the suitcase because it was too big.” Most readers link “it” to the trophy. Change big to small and the suitcase becomes the natural explanation. Attention connects words across distance using three learned roles:"
  },
  {
    "type": "list",
    "variant": "cards",
    "items": [
      "Query (Q) — The question — what the current word is searching for in its context.",
      "Key (K) — The label — how each token advertises what information it contains.",
      "Value (V) — The content — the actual vector passed along once a match score is computed."
    ]
  },
  {
    "type": "p",
    "text": "Suppose two visible tokens receive shares of 80% and 20%. If their values are 10 and 5, the result is 0.8 × 10 + 0.2 × 5 = 9. A real layer combines whole vectors, and multiple attention heads track different relationships (grammar, coreference, code scope) in parallel."
  },
  {
    "type": "h3",
    "text": "6.3 Can a decoder see the word big while processing the earlier word it?"
  },
  {
    "type": "p",
    "text": "No. In a causal decoder (like GPT/Llama), each position can only attend to itself and earlier tokens — future positions are masked out. Once “big” is reached, that later position can look back across the whole sentence."
  },
  {
    "type": "table",
    "headers": [
      "Current token",
      "Can see: it",
      "Can see: was",
      "Can see: too",
      "Can see: big"
    ],
    "rows": [
      [
        "it",
        "Allowed",
        "Masked",
        "Masked",
        "Masked"
      ],
      [
        "was",
        "Allowed",
        "Allowed",
        "Masked",
        "Masked"
      ],
      [
        "too",
        "Allowed",
        "Allowed",
        "Allowed",
        "Masked"
      ],
      [
        "big",
        "Allowed",
        "Allowed",
        "Allowed",
        "Allowed"
      ]
    ]
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p6-s3"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "Context → “I deposited cash at the bank” and “I sat on the river bank” give the same word different context.",
      "Mixing → If attention weights are 0.8 and 0.2 and scalar values are 10 and 5, the result is 9. Real values are vectors.",
      "Training → Pretraining learns broad patterns from sequences. Instruction tuning uses examples of useful responses. Preference training can further shape which responses are favoured."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p6-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "What is a transformer?",
    "blocks": [
      {
        "type": "p",
        "text": "It is a neural network architecture that repeatedly mixes information with attention and processes it through layers. This builds a representation of each token in context."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Why does word order matter?",
    "blocks": [
      {
        "type": "p",
        "text": "“A dog chased a cat” and “A cat chased a dog” contain the same words. Position information helps distinguish who chased whom."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Make both scores 2. Predict the new weights and combined value.",
    "blocks": [
      {
        "type": "p",
        "text": "Equal scores give 0.5 each and a result of 7.5. This isolates one mixing operation. It leaves out learned projections and the rest of the network."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p6-s5"
  },
  {
    "type": "details",
    "summary": "Quick check: What stops a decoder from peeking at future tokens during training? (An embedding, Temperature, or A causal mask)",
    "blocks": [
      {
        "type": "p",
        "text": "A causal mask. It sets future query-key scores to negative infinity before softmax, forcing their attention weights to exactly 0 so every token only depends on itself and earlier context."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p6-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "A decoder-only transformer starts with token embeddings and information about position. Self-attention mixes information from tokens in the sequence. A causal mask prevents looking ahead at future tokens during next-token training."
      },
      {
        "type": "p",
        "text": "A query describes what a position is looking for. A key helps determine how well another position matches. Its value carries information to combine. Scaled query-key scores go through softmax to produce mixing weights."
      },
      {
        "type": "p",
        "text": "Multiple heads can mix different signals. A feed-forward network transforms each position. Residual connections add earlier representations back in. Normalisation helps control scale. Repeat these blocks and project the final representation to vocabulary scores."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "from math import exp\n# Scores after scaling, for two visible positions\nscores, values = [2,0], [10,5]\nraw = [exp(s-max(scores)) for s in scores]\nweights = [x/sum(raw) for x in raw]\nprint([round(w,3) for w in weights])\nprint(round(sum(w*v for w,v in zip(weights,values)),3))"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "[0.881, 0.119]\n9.404"
          }
        ]
      },
      {
        "type": "details",
        "summary": "Quick recap — Make both scores 2. Predict the new weights and combined value.",
        "blocks": [
          {
            "type": "p",
            "text": "Equal scores give 0.5 each and a result of 7.5. This isolates one mixing operation. It leaves out learned projections and the rest of the network."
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
