import type { Module } from '../../../types/course';

export const pePracticalWalkthroughModule: Module = {
  id: "pe-practical-walkthrough",
  order: 4,
  title: "Practical Prompting Walkthrough",
  shortTitle: "Prompt Walkthrough",
  description: "Turn vague requests into crisp structured instructions, validate responses in Python, and review practical prompt examples and interview Q&A.",
  tone: "mint",
  lessons: [
    {
      id: "pe-vague-to-structured",
      moduleId: "pe-practical-walkthrough",
      order: 1,
      title: "What is a prompt?",
      shortTitle: "Prompt to Valid JSON",
      duration: "4 min read",
      tagline: "Extracting a city, tightening vague prompts, and validating JSON responses after generation.",
      analogy: { title: "Prompt Walkthrough", body: "Extracting a city, tightening vague prompts, and validating JSON responses after generation." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for Prompt to Valid JSON", options: ['Read complete'], correctIndex: 0, explanation: "Extracting a city, tightening vague prompts, and validating JSON responses after generation." },
      blogDoc: {
        sectionLabel: "Prompt Walkthrough",
        difficulty: "Beginner\u2013Intermediate",
        readTime: "5 min read",
        leadParagraphs: [
          "A prompt is the complete package of instructions, context, examples, and formatting rules you send to a model so it knows exactly what job to perform and when to stop.",
          "Think of it like writing a ticket for a new teammate. Saying “Summarise this order” leaves scope, fields, and missing-data rules wide open. Giving clear fields, exact constraints, and a fallback (`null` when missing) produces reliable results every time.",
          "In production apps, prompting is only half the job — always parse, validate schema, and check key values in Python after the model replies.",
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "Instruction",
      "Input text",
      "Model",
      "Pune"
    ],
    "details": [
      "Tell the model the exact task and output format: “Extract just the city. Return one word.”",
      "Pass the raw data cleanly separated from instructions: “Asha lives in Pune.”",
      "The LLM conditions on both the rule and the input text to score the best continuation.",
      "Outputs exactly “Pune” — and stops cleanly without extra filler words."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Extracting a city"
  },
  {
    "type": "p",
    "text": "Prompt — Extract just the city from “Asha lives in Pune”. Return one word."
  },
  {
    "type": "p",
    "text": "Output — Pune. The instruction selects the field and the format tells the model when to stop."
  },
  {
    "type": "h2",
    "text": "7.2 How do you turn a vague prompt into a useful instruction?",
    "id": "p7-s2"
  },
  {
    "type": "p",
    "text": "A user types “Summarise this order”. One reply might describe the items, another might include a shipping address. Before writing the prompt, decide what the next person or program actually needs."
  },
  {
    "type": "table",
    "headers": [
      "Version",
      "Prompt sent",
      "Why it works (or fails)"
    ],
    "rows": [
      [
        "Vague",
        "“Summarise this order.”",
        "Ambiguous fields, free-form text, hard to parse"
      ],
      [
        "Specific",
        "“Extract order_id, total_inr, delivery_date as JSON. Use only the text; set missing fields to null.”",
        "Fixed schema, prevents guessing absent dates"
      ],
      [
        "Output",
        "{\"order_id\":\"B12\",\"total_inr\":650,\"delivery_date\":null}",
        "Safe for downstream code; null flags missing info"
      ]
    ]
  },
  {
    "type": "list",
    "variant": "cards",
    "items": [
      "Task & role — State clearly what the model should do (extract, classify, summarize, or draft).",
      "Context & boundaries — Supply only the relevant text and forbid inventing outside facts.",
      "Output format — Request JSON, bullet points, or a single label so code can parse it reliably.",
      "Fallback rule — Explicitly allow null or “unknown” when required details are missing."
    ]
  },
  {
    "type": "h3",
    "text": "7.3 What should happen after the response arrives?"
  },
  {
    "type": "p",
    "text": "Warning — Parse the text as JSON, check the required fields, and compare important values against the source order. A perfectly valid JSON object can still say ₹560 instead of ₹650. Add a few-shot example showing how to return null whenever a field is absent."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p7-s3"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "Vague → “Explain library rules.” This leaves scope, sources and length open.",
      "Specific → “Answer in one sentence using only the supplied rule. Include its ID. Return unknown if the rule is insufficient.”",
      "Demonstration → Rule R1 says four books. Question “How many?” maps to {\"answer\":\"Four books\",\"source\":\"R1\"}. Question “What is the fee?” maps to {\"answer\":\"unknown\",\"source\":null}."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p7-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "What is an API?",
    "blocks": [
      {
        "type": "p",
        "text": "An application programming interface defines how programs communicate. Your program sends a request with the prompt and receives a response containing the model output."
      }
    ]
  },
  {
    "type": "details",
    "summary": "What is JSON and why use it?",
    "blocks": [
      {
        "type": "p",
        "text": "JSON is a text format for structured data. For example, {\"city\":\"Pune\"} lets a program read the city directly. Check that the value matches the original input."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Try “Nine books” with R1. Why does the function accept it?",
    "blocks": [
      {
        "type": "p",
        "text": "The function checks the structure and ID only. Compare the number with the source text to catch the error. Try R9 to see a rejected ID."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p7-s5"
  },
  {
    "type": "details",
    "summary": "Quick check: What does “few-shot prompting” mean? (Three worked pairs, longer timeout, or weight updates)",
    "blocks": [
      {
        "type": "p",
        "text": "Give three worked input–output pairs inside the prompt. Zero-shot gives no examples; few-shot demonstrates the exact pattern and edge cases (like returning null for missing fields) without touching model weights."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p7-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "A prompt supplies instructions, input and useful context. Specify the output format and what to do when evidence is missing. Zero-shot means giving no worked demonstrations. Few-shot means including a few input–output examples."
      },
      {
        "type": "p",
        "text": "An API lets your program send a request to a model server and receive a response. A local model can serve the same role. Keep the model call in a separate function so you can switch providers. Streaming displays partial output as it arrives."
      },
      {
        "type": "p",
        "text": "Parse the final response and check its fields. Structured output can constrain the format. A valid JSON object can still contain a false claim."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "import json\ndef parse_reply(raw, allowed):\n    data = json.loads(raw)\n    if not isinstance(data,dict) or set(data) != {\"answer\",\"source\"}:\n        raise ValueError(\"Unexpected structure\")\n    if not isinstance(data[\"answer\"],str) or not data[\"answer\"].strip():\n        raise ValueError(\"Missing answer\")\n    if data[\"answer\"] == \"unknown\":\n        if data[\"source\"] is not None: raise ValueError(\"Unexpected source\")\n    elif data[\"source\"] not in allowed:\n        raise ValueError(\"Unknown source\")\n    return data\n\n# Simulated response from a model\nprint(parse_reply('{\"answer\":\"Four books\",\"source\":\"R1\"}', [\"R1\"]))"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "{'answer': 'Four books', 'source': 'R1'}"
          }
        ]
      },
      {
        "type": "details",
        "summary": "Quick recap — Try “Nine books” with R1. Why does the function accept it?",
        "blocks": [
          {
            "type": "p",
            "text": "The function checks the structure and ID only. Compare the number with the source text to catch the error. Try R9 to see a rejected ID."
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
