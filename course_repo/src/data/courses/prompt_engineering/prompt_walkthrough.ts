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
        readTime: "4 min read",
        leadParagraphs: [],
        richBlocks: [
  {
    "type": "p",
    "text": "A prompt is the instruction and information you give a model to guide its response."
  },
  {
    "type": "flow",
    "steps": [
      "Instruction",
      "Input text",
      "Model",
      "Pune"
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Extracting a city"
  },
  {
    "type": "p",
    "text": "Extract just the city from “Asha lives in Pune”. Return one word."
  },
  {
    "type": "p",
    "text": "Pune. The instruction selects the field and the format tells the model when to stop."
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
    "type": "p",
    "text": "Try this input. “Order B12 contains two books. Total ₹650.” Ask the model to extract the order ID, total in rupees and delivery date. Tell it to use only the text and leave missing fields as null."
  },
  {
    "type": "p",
    "text": "A useful result is {\"order_id\":\"B12\",\"total_inr\":650,\"delivery_date\":null}. The null tells your application that the date was absent. A guessed date could trigger a false delivery reminder."
  },
  {
    "type": "h3",
    "text": "7.3 What should happen after the response arrives?"
  },
  {
    "type": "p",
    "text": "Parse the text as JSON, check the required fields and compare important values with the order. A perfectly formatted response can still say ₹560. Add an example showing how to handle a missing delivery date if the model frequently guesses."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p7-s3"
  },
  {
    "type": "list",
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
    "type": "p",
    "text": "Give three worked input–output pairs Use a longer timeout Update the model weights"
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
        "type": "p",
        "text": "Try “Nine books” with R1. Why does the function accept it? Check your reasoningThe function checks the structure and ID only. Compare the number with the source text to catch the error. Try R9 to see a rejected ID."
      }
    ]
  }
],
      },
    }
  ],
};
