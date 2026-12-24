import type { Module } from '../../../types/course';

export const genaiLifecycleGuideModule: Module = {
  id: "genai-end-to-end-flow",
  order: 2,
  title: "Generative AI Complete Walkthrough",
  shortTitle: "GenAI Walkthrough",
  description: "Full step-by-step explanations covering AI, ML, DL, GenAI, tokens, temperature, embeddings, RAG, and how every piece connects across a real request \u2014 with examples, diagrams, code, collapsible outputs, and interview Q&A.",
  tone: "sage",
  lessons: [
    {
      id: "genai-guide-ai-ml-dl-llm",
      moduleId: "genai-end-to-end-flow",
      order: 1,
      title: "What is artificial intelligence?",
      shortTitle: "AI, ML, DL & GenAI",
      duration: "6 min read",
      tagline: "What AI, ML, deep learning, and Generative AI are — how LLMs pick continuations, where knowledge comes from, examples, and interview Q&A.",
      analogy: { title: "GenAI Walkthrough", body: "What AI, ML, deep learning, and Generative AI are — how LLMs pick continuations, where knowledge comes from, examples, and interview Q&A." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for AI, ML, DL & GenAI", options: ['Read complete'], correctIndex: 0, explanation: "What AI, ML, deep learning, and Generative AI are — how LLMs pick continuations, where knowledge comes from, examples, and interview Q&A." },
      blogDoc: {
        sectionLabel: "GenAI Walkthrough",
        difficulty: "Beginner",
        readTime: "6 min read",
        definition:
          "Artificial intelligence (AI) means building computer programs that can do tasks that normally need human thinking — like understanding speech, reading text, spotting objects in a photo, or planning the fastest route home.",
        leadParagraphs: [
          "Think of it like teaching a computer to be a helpful assistant. Instead of only doing simple math or following a fixed checklist, an AI system can recognize patterns, make decisions, or create useful replies.",
          "Not all AI learns from data: some older AI programs simply follow hand-written rules (if X happens, do Y). Modern AI usually learns patterns from lots of examples — which is where machine learning, deep learning, and Generative AI come in.",
        ],
        richBlocks: [
  {
    "type": "h2",
    "text": "1.2 What is machine learning?",
    "id": "p1-s2"
  },
  {
    "type": "p",
    "text": "Machine learning (ML) is a way for computers to learn patterns from examples instead of being given every rule by hand. A spam filter learns from emails already marked as spam or safe, then uses those patterns to judge new emails it has never seen before."
  },
  {
    "type": "p",
    "text": "Think of it like learning from flashcards. With traditional programming, a developer writes exact instructions (if a message contains these words, block it). With machine learning, you show the computer thousands of examples and it figures out the patterns on its own."
  },
  {
    "type": "p",
    "text": "That is why ML works so well for messy real-world tasks — predicting house prices, flagging suspicious payments, recommending videos, or spotting cats in photos — where writing fixed rules for every case would be nearly impossible."
  },
  {
    "type": "h2",
    "text": "How are AI, ML, deep learning and GenAI related?",
    "id": "p1-s3"
  },
  {
    "type": "p",
    "text": "Imagine three photo apps. One sorts photos using a rule you write. Another learns from labelled photos to recognise cats. A third writes a sentence describing the photo. All three can be part of an AI system, but they solve different problems."
  },
  {
    "type": "tree",
    "variant": "nested",
    "root": {
      "title": "Artificial intelligence (AI)",
      "note": "The broad field of building intelligent systems",
      "highlight": true,
      "children": [
        {
          "title": "Rule-based reasoning",
          "note": "Apply rules written by people"
        },
        {
          "title": "Machine learning (ML)",
          "note": "Learn patterns from examples",
          "highlight": true,
          "children": [
            {
              "title": "Classical ML",
              "note": "A decision tree predicts a price range"
            },
            {
              "title": "Deep learning (DL)",
              "note": "Learn using many layers of calculations",
              "highlight": true,
              "children": [
                {
                  "title": "Classification",
                  "note": "Give a photo the label “cat”"
                },
                {
                  "title": "Modern generative AI",
                  "note": "Create content from learned patterns",
                  "highlight": true,
                  "children": [
                    {
                      "title": "Generative language models",
                      "note": "Write “A cat sleeps on a blue chair.”",
                      "highlight": true
                    },
                    {
                      "title": "Image and audio generators",
                      "note": "Create a picture or a sound clip"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "caption": "Click any layer or branch to inspect how AI, machine learning, deep learning, and Generative AI sit inside one another."
  },
  {
    "type": "details",
    "summary": "Quick recap — What does deep mean?",
    "blocks": [
      {
        "type": "p",
        "text": "Think of looking at a cat photo. An early layer might respond to edges. Later layers can combine those signals into textures, ears and larger shapes. The model learns useful combinations from examples. You do not have to write a rule for each possible ear shape."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Quick recap — Why does GenAI appear under deep learning?",
    "blocks": [
      {
        "type": "p",
        "text": "Most modern text and image generators use deep neural networks. Deep learning describes how a model is built. Generative describes what it can do. The tree illustrates a common route. Older generative models can also work without deep networks, and one model can perform several tasks."
      }
    ]
  },
  {
    "type": "p",
    "text": "Check your understanding. A photo app returns “cat, 98%”. A second app creates a picture of a cat wearing glasses. Which one generated new content?"
  },
  {
    "type": "details",
    "summary": "Show the reasoning",
    "blocks": [
      {
        "type": "p",
        "text": "The first picked a class and assigned a score. The second produced new pixels. Both could use deep learning. Only the second task requires image generation."
      }
    ]
  },
  {
    "type": "h2",
    "text": "1.3 What is Generative AI?",
    "id": "p1-s4"
  },
  {
    "type": "p",
    "text": "Generative AI is a type of artificial intelligence that learns patterns from existing data and uses those patterns to create brand-new content — instead of only picking a label or score."
  },
  {
    "type": "p",
    "text": "Think of it like a chef who has tasted thousands of recipes. Instead of just naming a dish, they can invent a new one from whatever ingredients (your prompt) you hand them — writing an email, drafting Python code, or sketching a new image."
  },
  {
    "type": "p",
    "text": "Because it builds each output from learned probabilities step by step, the result feels natural and creative — though it is not guaranteed to be factually right, so important claims still need checking."
  },
  {
    "type": "p",
    "text": "It can generate"
  },
  {
    "type": "list",
    "variant": "chips",
    "ordered": false,
    "items": [
      "Text",
      "Images",
      "Videos",
      "Music",
      "Programming code",
      "Speech",
      "Structured data"
    ]
  },
  {
    "type": "flow",
    "steps": [
      "Request",
      "Language model",
      "New text"
    ],
    "details": [
      "Your prompt, question, or instruction enters as text — e.g. “Write a polite reminder about a book due tomorrow.”",
      "Learned neural patterns score likely next tokens conditioned on your request and context.",
      "Selected tokens are chained together into brand-new text, code, or structured JSON. Fluent drafts still need fact-checking."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Text generation"
  },
  {
    "type": "p",
    "text": "Prompt — Write a polite reminder about a book due tomorrow."
  },
  {
    "type": "p",
    "text": "Output — Please remember to return your book tomorrow. Thank you!"
  },
  {
    "type": "h3",
    "text": "Example 2 — Code generation"
  },
  {
    "type": "p",
    "text": "Prompt — Write a Python function that doubles a number."
  },
  {
    "type": "code",
    "code": "def double(n):\n    return n * 2\n\nprint(double(6))"
  },
  {
    "type": "details",
    "summary": "Show output",
    "blocks": [
      {
        "type": "code",
        "code": "12"
      }
    ]
  },
  {
    "type": "h3",
    "text": "Example 3 — Structured data"
  },
  {
    "type": "p",
    "text": "Prompt — Extract the city and name from “Asha lives in Pune”."
  },
  {
    "type": "details",
    "summary": "Show output",
    "blocks": [
      {
        "type": "code",
        "code": "{\"name\":\"Asha\", \"city\":\"Pune\"}"
      }
    ]
  },
  {
    "type": "h2",
    "text": "1.4 How does an LLM generate text?",
    "id": "p1-s5"
  },
  {
    "type": "p",
    "text": "A large language model (LLM) learns patterns in language. A common way it writes an answer is to predict one small piece of text, append it to the text so far and repeat."
  },
  {
    "type": "h3",
    "text": "Step 1 — Start with a sentence"
  },
  {
    "type": "p",
    "text": "Prompt — “The capital of India is ____.”"
  },
  {
    "type": "list",
    "variant": "chips",
    "items": [
      "The",
      "capital",
      "of",
      "India",
      "is",
      "____"
    ]
  },
  {
    "type": "p",
    "text": "You can probably finish this without thinking. What would the computer need to do? First, a tokenizer breaks the sentence into pieces called tokens. It replaces each piece with a number from a vocabulary. These numbers are identifiers, like roll numbers in a classroom. A bigger ID does not mean a more important word."
  },
  {
    "type": "h3",
    "text": "Step 2 — Use the context"
  },
  {
    "type": "p",
    "text": "The model converts the IDs into lists of numbers called embeddings. Its layers combine information across the sentence. “Capital” could mean money, a city or an uppercase letter. “Of India” helps narrow the likely meaning to a city. Later, the Deep Learning & Transformers course explains how attention helps combine these clues."
  },
  {
    "type": "h3",
    "text": "Step 3 — Compare possible continuations"
  },
  {
    "type": "p",
    "text": "The model gives every possible next token a score. A calculation called softmax converts those scores into probabilities adding up to 100%. For a first example, pretend each city below is a single choice."
  },
  {
    "type": "bars",
    "title": "Illustrative next-choice probabilities",
    "items": [
      {
        "label": "New Delhi · 85%",
        "pct": 85.0
      },
      {
        "label": "Mumbai · 8%",
        "pct": 8.0
      },
      {
        "label": "Bangalore · 5%",
        "pct": 5.0
      },
      {
        "label": "Chennai · 2%",
        "pct": 2.0
      }
    ],
    "caption": "These are invented teaching numbers. A real model scores tokens across its vocabulary. New Delhi may require multiple steps. The 85% describes a choice in this example, not a verified probability of truth."
  },
  {
    "type": "h3",
    "text": "Step 4 — Choose and repeat"
  },
  {
    "type": "p",
    "text": "Choosing the highest score is called greedy decoding. Sampling instead draws from the distribution. Imagine 100 tickets, 85 marked New Delhi. Picking one at random usually gives New Delhi, but another ticket can win."
  },
  {
    "type": "list",
    "ordered": true,
    "items": [
      "Start with “The capital of India is”.",
      "Suppose the next token adds “ New”. The model now sees “The capital of India is New”.",
      "Using that updated text, it predicts “ Delhi”.",
      "It may add a full stop and then a special end token. An application can also stop generation at a length limit."
    ]
  },
  {
    "type": "h3",
    "text": "Step 5 — Try the selection in Python"
  },
  {
    "type": "code",
    "code": "choices = {\"New Delhi\": 85, \"Mumbai\": 8,\n           \"Bangalore\": 5, \"Chennai\": 2}\nwinner = max(choices, key=choices.get)\nprint(winner)"
  },
  {
    "type": "details",
    "summary": "Show output",
    "blocks": [
      {
        "type": "code",
        "code": "New Delhi"
      }
    ]
  },
  {
    "type": "p",
    "text": "Here we supplied the numbers ourselves. The code demonstrates only the choice. Change Mumbai to 90 and New Delhi to 3. The program will now choose Mumbai even though the capital has not changed. This shows why picking the largest score cannot check a fact."
  },
  {
    "type": "h2",
    "text": "1.5 Where does the knowledge come from?",
    "id": "p1-s6"
  },
  {
    "type": "list",
    "variant": "cards",
    "items": [
      "Training (practice with feedback) — Suppose a training sequence says “A puppy is a young dog”. The model sees the prefix and predicts what follows. If it gives “dog” a low probability, the error provides a signal to adjust its internal numbers. Repeating this across many examples helps it learn patterns that work on new sentences.",
      "Inference (using learned numbers) — If you ask “What do we call a young dog?”, the model can produce “puppy” even though your question uses a different word order. Ordinary chat generation keeps the learned weights fixed. A new message can change the answer by changing the context."
    ]
  },
  {
    "type": "details",
    "summary": "Interview challenge — Does an LLM automatically search the internet?",
    "blocks": [
      {
        "type": "p",
        "text": "No. A model can generate from its learned patterns and the text it receives. A chat application can separately call a search tool and supply results. For a question about today’s train schedule, the application needs a current source."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p1-s7"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "Classify → “Can I keep this book longer?” becomes the label renewal.",
      "Retrieve → The app finds rule R2, “A book may be renewed once.”",
      "Generate → The model writes “Yes, you can renew it once.” A fluent answer can still be wrong if a condition is missing."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p1-s8"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "How is classification different from generation?",
    "blocks": [
      {
        "type": "p",
        "text": "A classifier chooses a label such as reminder. A generator writes the actual reminder. A language model can do both when given different instructions."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Is a chatbot the same as a model?",
    "blocks": [
      {
        "type": "p",
        "text": "A model produces predictions. A chatbot also manages the conversation, displays messages and may call search tools."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Design the three outputs for “How many books can I borrow?” given R1, “Members can borrow four books.”",
    "blocks": [
      {
        "type": "p",
        "text": "Intent = borrowing limit. Source = R1. Reply = “You can borrow up to four books.” Adding a due date would introduce an unsupported detail."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p1-s9"
  },
  {
    "type": "details",
    "summary": "Quick check: Which part splits text into IDs, fetches facts, and writes the reply?",
    "blocks": [
      {
        "type": "list",
        "variant": "cards",
        "items": [
          "Tokenizer — Breaks text into subword units and replaces each piece with a vocabulary ID.",
          "Retriever — Finds the closest supporting rules or documents before the model writes.",
          "Generator — Predicts output tokens step by step to compose the final answer."
        ]
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p1-s10"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "AI is the broad field of making computers perform tasks such as recognising speech or making decisions. In machine learning, a program learns patterns from examples. Deep learning uses neural networks with many layers. Generative AI describes what a system does when it creates content such as text, images or audio."
      },
      {
        "type": "p",
        "text": "A large language model (LLM) learns patterns in sequences of text units. A chat app wraps a model with instructions, conversation history and sometimes search or other tools. Those parts can change independently."
      },
      {
        "type": "p",
        "text": "Imagine a campus library. We’ll build an assistant for it using fictional rules. Our first engineering decision is what the system should return."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "# One input, three different outputs. These are examples, not a model call.\nquestion = \"Can I keep this book longer?\"\noutputs = {\"intent\": \"renewal\", \"source\": \"R2\",\n           \"reply\": \"You can renew a book once.\"}\nfor task, value in outputs.items():\n    print(task, \"→\", value)"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "intent → renewal\nsource → R2\nreply → You can renew a book once."
          }
        ]
      },
      {
        "type": "p",
        "text": "Design the three outputs for “How many books can I borrow?” given R1, “Members can borrow four books.” Check your reasoningIntent = borrowing limit. Source = R1. Reply = “You can borrow up to four books.” Adding a due date would introduce an unsupported detail."
      }
    ]
  }
],
      },
    },    {
      id: "genai-guide-lifecycle-branches",
      moduleId: "genai-end-to-end-flow",
      order: 2,
      title: "How do all these topics work together?",
      shortTitle: "How It All Connects",
      duration: "4 min read",
      tagline: "Before the question, while the reader waits (RAG vs live tool branch), and after the reply.",
      analogy: { title: "GenAI Walkthrough", body: "Before the question, while the reader waits (RAG vs live tool branch), and after the reply." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for How It All Connects", options: ['Read complete'], correctIndex: 0, explanation: "Before the question, while the reader waits (RAG vs live tool branch), and after the reply." },
      blogDoc: {
        sectionLabel: "GenAI Walkthrough",
        difficulty: "Beginner",
        readTime: "5 min read",
        definition:
          "Every real AI application combines three kinds of work: written rules (retrieval), live data (tools/APIs), and deterministic code — rather than asking a single LLM call to guess all three.",
        leadParagraphs: [
          "Imagine you are building a library assistant. Every real AI application combines three kinds of work: written rules, live data, and deterministic code. No single LLM call should guess all three on its own.",
          "Below is the complete end-to-end map of how every course topic works together for one single user request — before the question arrives, while the user waits, and after the reply is sent.",
        ],
        richBlocks: [
  {
    "type": "p",
    "text": "Prompt — “Can I renew my book, and what will the new due date be?”"
  },
  {
    "type": "tree",
    "variant": "branches",
    "root": {
      "title": "Reader’s question",
      "highlight": true,
      "children": [
        {
          "title": "Policy branch · RAG",
          "note": "Search the handbook. One renewal adds 14 days if nobody has reserved the book."
        },
        {
          "title": "Live data branch · Tool call",
          "note": "Check the authorised loan record. No renewals used, no reservations, due 10 June."
        },
        {
          "title": "Calculation branch · Python",
          "note": "Apply the policy to the record. Add 14 days to 10 June to get 24 June."
        }
      ]
    },
    "caption": "These are fictional rules. The date calculation depends on the first two results. Actually renewing the loan would require a separate action."
  },
  {
    "type": "h3",
    "text": "Step-by-step Request Lifecycle"
  },
  {
    "type": "flow",
    "steps": [
      "User asks",
      "Retrieve policy",
      "Fetch live record",
      "Calculate date",
      "Draft reply",
      "Evaluate & log"
    ],
    "details": [
      "The user sends a natural-language question through the web app or API.",
      "RAG embeds the question and retrieves the matching handbook rule (R2: +14 days if not reserved).",
      "A tool call queries the live database for renewals used, reservation flag, and current due date.",
      "Plain Python applies the rule deterministically (10 June + 14 days = 24 June) — no LLM math guessing.",
      "The LLM combines instructions, policy text, and Python result into a clear, grounded answer.",
      "Monitoring logs latency, retrieved sources, and checks whether the reply stayed faithful to the facts."
    ]
  },
  {
    "type": "h2",
    "text": "Which parts happen before the question?",
    "id": "connections-s2"
  },
  {
    "type": "p",
    "text": "Math & ML · Numbers and learning. Vectors hold numbers, matrices organise them and neural networks transform them. Training uses errors to adjust the network’s weights. An application can use a model that somebody has already trained. You do not have to repeat training for every question."
  },
  {
    "type": "p",
    "text": "Embeddings & RAG · Preparing documents. Split the handbook into passages. An embedding model turns each passage into a vector. A searchable index stores those vectors with page references. Updating the handbook means refreshing the relevant entries. The language model’s weights can stay the same."
  },
  {
    "type": "h2",
    "text": "What happens while the reader waits?",
    "id": "connections-s3"
  },
  {
    "type": "p",
    "text": "Embeddings & RAG · Finding evidence. The words “keep it longer” may be close in meaning to “renew”. Embed the question and compare it with the indexed passages. Retrieve the actual text of the closest rules so the generator can read the conditions."
  },
  {
    "type": "p",
    "text": "APIs & Agents · Connecting the application. An API carries requests between programs. A tool is a particular operation, such as checking a loan. A fixed workflow can run the steps shown above. An agent becomes useful when the next step depends on what it discovers, such as finding a separate policy for reserved books."
  },
  {
    "type": "p",
    "text": "Prompting & LLMs · Writing the answer. The prompt combines instructions, the question and evidence. The tokenizer turns it into IDs. The transformer turns those IDs into internal vectors and uses attention to connect the dates and conditions. It predicts one output token at a time until the reply is complete."
  },
  {
    "type": "p",
    "text": "Note — Two meanings of embedding: Search usually compares one vector per passage with a question vector. Inside the language model, each token starts with its own vector. Both represent information with numbers, but they serve different jobs and may come from different models."
  },
  {
    "type": "h2",
    "text": "What happens after the reply?",
    "id": "connections-s4"
  },
  {
    "type": "p",
    "text": "LLMOps & Fine-Tuning · Measure, improve and operate. Check whether the assistant found the right rule, used the correct date and avoided claiming it had renewed the loan. Deployment makes the whole workflow available to readers and lets you monitor failures."
  },
  {
    "type": "table",
    "headers": [
      "What went wrong",
      "Which layer to fix",
      "Concrete action"
    ],
    "rows": [
      [
        "Missed the renewal rule",
        "Embeddings & RAG",
        "Improve chunking, search ranking, or metadata filters"
      ],
      [
        "Read the rule but ignored the due date",
        "Prompting & LLMs",
        "Clarify prompt instructions and verify output structure"
      ],
      [
        "Wrong live loan or reservation status",
        "APIs & Tool call",
        "Check tool schema, permissions, and database response"
      ],
      [
        "Consistently fails a learned style/format",
        "Fine-Tuning",
        "Train on curated examples after prompting hits a ceiling"
      ],
      [
        "Slow, expensive, or silent outages",
        "LLMOps & Deployment",
        "Add tracing, automated evals, caching, and error alerts"
      ]
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "from datetime import date, timedelta\n\nloan = {\"due\": date(2026, 6, 10), \"renewals_used\": 0, \"reserved\": False}\nif loan[\"renewals_used\"] == 0 and not loan[\"reserved\"]:\n    new_due = loan[\"due\"] + timedelta(days=14)\n    print(f\"Eligible — new due date: {new_due.isoformat()}\")\nelse:\n    print(\"Not eligible for renewal\")"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "Eligible — new due date: 2026-06-24"
          }
        ]
      }
    ]
  },
  {
    "type": "details",
    "summary": "Quick check: Why use Python instead of the LLM to add 14 days?",
    "blocks": [
      {
        "type": "p",
        "text": "Adding dates is exact arithmetic with clear rules (including month lengths and leap years). Plain Python computes 2026-06-24 reliably every time, while the LLM focuses on explaining the result in friendly language."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Interview challenge — What changes if someone reserves the book?",
    "blocks": [
      {
        "type": "p",
        "text": "The handbook and trained model can stay unchanged. The live record changes. The workflow should apply the exception, skip the date calculation and explain why renewal is unavailable. This is why retrieving a policy alone cannot establish eligibility."
      }
    ]
  }
],
      },
    },    {
      id: "genai-guide-tokens-temp",
      moduleId: "genai-end-to-end-flow",
      order: 3,
      title: "What is a token?",
      shortTitle: "Tokens & Temperature",
      duration: "4 min read",
      tagline: "What tokens are, why outputs vary, and how temperature changes next-word sampling.",
      analogy: { title: "GenAI Walkthrough", body: "What tokens are, why outputs vary, and how temperature changes next-word sampling." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for Tokens & Temperature", options: ['Read complete'], correctIndex: 0, explanation: "What tokens are, why outputs vary, and how temperature changes next-word sampling." },
      blogDoc: {
        sectionLabel: "GenAI Walkthrough",
        difficulty: "Beginner",
        readTime: "5 min read",
        definition:
          "A token is one small piece of text a language model processes at a time — and when the model finishes scoring every possible next token, sampling settings like temperature decide which one gets picked.",
        leadParagraphs: [
          "Think of temperature like a focus dial. Turn it down toward 0 and the model picks the single safest, most likely word every time. Turn it up and lower-ranked alternatives get a real chance to win, making answers more varied and creative.",
          "Crucial rule: changing temperature only reshapes probabilities among options the model already scored. It never searches the web or checks whether a claim is actually true.",
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "Text",
      "Token IDs",
      "Next token",
      "Longer text"
    ],
    "details": [
      "Incoming text enters the tokenizer — words, spaces, and punctuation are split into pieces.",
      "Each token piece is mapped to its integer ID from the model vocabulary.",
      "The model scores every candidate next token; softmax turns scores into probabilities, and decoding picks one.",
      "The picked token is appended to the sequence and fed right back in for the next step."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Predicting a word"
  },
  {
    "type": "p",
    "text": "Prompt — Complete “I drink hot …” using ten example endings, seven tea and three coffee."
  },
  {
    "type": "p",
    "text": "Output — A simple count model gives tea a 70% chance and coffee a 30% chance. Tea is more likely. The speaker may still prefer coffee."
  },
  {
    "type": "bars",
    "title": "Next word out of ten examples",
    "items": [
      {
        "label": "Tea · 7 (70%)",
        "pct": 100.0
      },
      {
        "label": "Coffee · 3 (30%)",
        "pct": 42.9
      }
    ],
    "caption": "Seven of ten examples end in tea. Repeated sampling can still pick coffee about 3 in 10 times."
  },
  {
    "type": "h2",
    "text": "4.2 Why does a model sometimes answer differently?",
    "id": "p4-s2"
  },
  {
    "type": "p",
    "text": "Suppose a training collection has ten sentences beginning “I drink hot”. Seven continue with tea and three with coffee. A tiny model can learn these proportions by counting. A large model uses a neural network to estimate probabilities from much richer context."
  },
  {
    "type": "p",
    "text": "With greedy decoding, choose tea because 70% is the largest share. With sampling, imagine drawing one of ten slips from a bag. Seven say tea. Three say coffee. Repeated draws can produce different answers."
  },
  {
    "type": "p",
    "text": "Now add “before bed because I avoid caffeine”. A model that looks only at the last word misses much of the meaning. A model that can use the earlier words has a chance to shift its prediction toward a herbal drink."
  },
  {
    "type": "h3",
    "text": "4.3 What does temperature change?"
  },
  {
    "type": "p",
    "text": "It changes how strongly the model favours high-scoring options. At a lower temperature the favourite tends to dominate. At a higher one the alternatives get more chances. If all available information is wrong, changing the temperature cannot supply the missing fact."
  },
  {
    "type": "table",
    "headers": [
      "Temperature",
      "Behavior",
      "Best used for"
    ],
    "rows": [
      [
        "0.0 (greedy)",
        "Always picks the top-scoring token",
        "Code, JSON extraction, classification"
      ],
      [
        "0.2 – 0.4",
        "Focused with slight flexibility",
        "RAG answers, technical summaries"
      ],
      [
        "0.7 – 0.9",
        "Balanced variety and coherence",
        "Chat, drafting emails, explanations"
      ],
      [
        "1.2+",
        "Flatter distribution, surprising choices",
        "Brainstorming (higher risk of nonsense)"
      ]
    ]
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p4-s3"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "Counts → “read books” occurs twice and “read poems” once. Given read, a count model gives books 2/3 and poems 1/3.",
      "Context budget → With a hypothetical shared limit of 4,000 tokens, 600 for instructions and 900 reserved for output leave 2,500 for history, question and sources.",
      "Failure → “The library closes at …” might continue with a plausible time even if the model has never seen our opening hours. An unsupported invention is often called a hallucination."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p4-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "Does one token always equal one word?",
    "blocks": [
      {
        "type": "p",
        "text": "No. A word can split into several pieces. Punctuation can also be a token. The exact split depends on the tokenizer."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Why can an LLM invent a fact?",
    "blocks": [
      {
        "type": "p",
        "text": "It predicts plausible continuations. When evidence is missing, a plausible date or name can be incorrect. Ask for supporting evidence and check it."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Add “read comics” twice. Predict the probabilities before running the cell.",
    "blocks": [
      {
        "type": "p",
        "text": "Books and comics each get 2/5. Poems gets 1/5. This bigram model only uses one previous word, so it cannot distinguish “children read” from “adults read”."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p4-s5"
  },
  {
    "type": "details",
    "summary": "Quick check: Why can even greedy decoding (temperature = 0) produce a wrong answer?",
    "blocks": [
      {
        "type": "p",
        "text": "The most likely continuation can still be false. Greedy decoding never searches the web and never retrains the model — it simply chooses whichever token has the highest predicted probability."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p4-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "A tokenizer splits text into units and maps them to IDs. A token might be a word, punctuation or part of a word. Our exercise uses spaces so you can see every step. Real token boundaries depend on the tokenizer."
      },
      {
        "type": "p",
        "text": "An autoregressive model predicts the next token, adds it to the sequence and repeats. A softmax converts raw scores called logits into probabilities that sum to one. Greedy decoding picks the largest. Sampling draws from the distribution."
      },
      {
        "type": "p",
        "text": "Lower positive temperature sharpens the distribution. Higher temperature flattens it. Top-p sampling keeps a set of likely tokens whose cumulative probability reaches a threshold. These settings affect variety. They cannot verify facts."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "from collections import Counter\npairs = [\"read books\", \"read poems\", \"read books\"]\ncounts = Counter(s.split()[1] for s in pairs if s.split()[0]==\"read\")\nfor word, n in counts.items():\n    print(word, round(n/sum(counts.values()), 3))"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "books 0.667\npoems 0.333"
          }
        ]
      },
      {
        "type": "details",
        "summary": "Quick recap — Add “read comics” twice. Predict the probabilities before running the cell.",
        "blocks": [
          {
            "type": "p",
            "text": "Books and comics each get 2/5. Poems gets 1/5. This bigram model only uses one previous word, so it cannot distinguish “children read” from “adults read”."
          }
        ]
      }
    ]
  }
],
      },
    },    {
      id: "genai-guide-embeddings-kw",
      moduleId: "genai-end-to-end-flow",
      order: 4,
      title: "What is an embedding?",
      shortTitle: "Embeddings & Keywords",
      duration: "4 min read",
      tagline: "How semantic search finds words you never typed — and why you still keep keyword search.",
      analogy: { title: "GenAI Walkthrough", body: "How semantic search finds words you never typed — and why you still keep keyword search." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for Embeddings & Keywords", options: ['Read complete'], correctIndex: 0, explanation: "How semantic search finds words you never typed — and why you still keep keyword search." },
      blogDoc: {
        sectionLabel: "GenAI Walkthrough",
        difficulty: "Intermediate",
        readTime: "4 min read",
        definition:
          "An embedding is a list of numbers that represents meaning so a computer can compare items.",
        leadParagraphs: [],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "Search phrase",
      "Numbers",
      "Compare",
      "Closest result"
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Finding a hotel"
  },
  {
    "type": "p",
    "text": "Search for “cheap places to stay”."
  },
  {
    "type": "p",
    "text": "A meaning-based search can return “budget hotels” even though the phrases share no words."
  },
  {
    "type": "bars",
    "title": "Similarity to the borrowing query",
    "items": [
      {
        "label": "Loans · 1",
        "pct": 100.0
      },
      {
        "label": "Mixed · 0.707",
        "pct": 70.7
      },
      {
        "label": "Hours · 0",
        "pct": 0.0
      }
    ],
    "caption": "Toy scores. A longer bar means a closer match in direction."
  },
  {
    "type": "h2",
    "text": "5.2 How can a search engine find words you never typed?",
    "id": "p5-s2"
  },
  {
    "type": "p",
    "text": "You type “my phone dies quickly”. A help article says “reduce battery drain”. An exact word search might miss the match. An embedding model has learned to place related expressions near one another in a space of numbers."
  },
  {
    "type": "p",
    "text": "Imagine a map with two directions, battery problems and display problems. Put your query at [1, 0], the battery guide at [3, 0], and a screen repair guide at [0, 2]. The battery guide points the same way as your query, although its arrow is longer."
  },
  {
    "type": "p",
    "text": "Cosine similarity compares directions. For the battery guide multiply matching coordinates and add them, giving 1 × 3 + 0 × 0 = 3. Divide by the lengths 1 × 3 to get 1. The screen guide gives 0. We return the battery guide first."
  },
  {
    "type": "h3",
    "text": "5.3 Why keep a keyword search too?"
  },
  {
    "type": "p",
    "text": "A search for a specific part number can fail if the model groups similar numbers together. Combine meaning-based results with exact matches. Real embeddings usually have many dimensions and their individual coordinates rarely carry simple labels."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p5-s3"
  },
  {
    "type": "list",
    "ordered": false,
    "items": [
      "Toy axes → Imagine the two coordinates mean borrowing and opening hours. Real embedding dimensions rarely have such tidy names.",
      "Query → [1, 0] compared with [3, 0] gives 3 / (1 × 3) = 1. Compared with [0, 2] it gives 0.",
      "Trap → “Renewals allowed” and “Renewals prohibited” share a topic. Similarity cannot tell you which statement is current."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p5-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "What is a vector database?",
    "blocks": [
      {
        "type": "p",
        "text": "It stores vectors with IDs and other details and helps find nearby vectors. The IDs let the app fetch the original passages."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Can similar passages contradict each other?",
    "blocks": [
      {
        "type": "p",
        "text": "Yes. “Pets allowed” and “Pets prohibited” cover the same subject. Check which rule applies before answering."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Change the query to [0, 1]. Which passage wins? What about [1, 1]?",
    "blocks": [
      {
        "type": "p",
        "text": "Hours wins first. Mixed wins second because the directions match exactly. Scaling a vector by a positive number leaves cosine unchanged."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p5-s5"
  },
  {
    "type": "p",
    "text": "BK-203 Can I stay longer? Tell me about borrowing"
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p5-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "An embedding maps text to a vector. A model trained for retrieval tries to put related questions and passages near each other. Use compatible encoders for documents and queries."
      },
      {
        "type": "p",
        "text": "Cosine similarity measures alignment. Divide the dot product by the product of vector lengths. A score near 1 means similar directions. A zero vector has no direction. The numbers below are invented so you can calculate them by hand."
      },
      {
        "type": "p",
        "text": "Keyword search excels at exact identifiers like BK-203. Semantic search can connect different phrases like “keep longer” and “renew”. Hybrid retrieval combines both signals."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "from math import sqrt\ndef cosine(a,b):\n    assert len(a)==len(b)\n    norm = lambda v: sqrt(sum(x*x for x in v))\n    if not norm(a)*norm(b):\n        raise ValueError(\"Zero vector\")\n    return sum(x*y for x,y in zip(a,b))/(norm(a)*norm(b))\n\nquery = [1,0]\nfor name,v in {\"loans\":[3,0],\"hours\":[0,2],\"mixed\":[1,1]}.items():\n    print(name, round(cosine(query,v),3))"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "loans 1.0\nhours 0.0\nmixed 0.707"
          }
        ]
      },
      {
        "type": "p",
        "text": "Change the query to [0, 1]. Which passage wins? What about [1, 1]? Check your reasoningHours wins first. Mixed wins second because the directions match exactly. Scaling a vector by a positive number leaves cosine unchanged."
      }
    ]
  }
],
      },
    },    {
      id: "genai-guide-rag-debugging",
      moduleId: "genai-end-to-end-flow",
      order: 5,
      title: "What is RAG?",
      shortTitle: "RAG & Debugging Answers",
      duration: "5 min read",
      tagline: "Return-policy RAG, building a college handbook assistant, and tracing wrong answers step by step.",
      analogy: { title: "GenAI Walkthrough", body: "Return-policy RAG, building a college handbook assistant, and tracing wrong answers step by step." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for RAG & Debugging Answers", options: ['Read complete'], correctIndex: 0, explanation: "Return-policy RAG, building a college handbook assistant, and tracing wrong answers step by step." },
      blogDoc: {
        sectionLabel: "GenAI Walkthrough",
        difficulty: "Intermediate",
        readTime: "5 min read",
        definition:
          "Retrieval-augmented generation (RAG) finds the most relevant passages from your own documents first, then hands those passages to the LLM so it can answer with grounded evidence and citations.",
        leadParagraphs: [
          "Think of an open-book exam. Instead of forcing the model to memorize a 200-page handbook inside its weights, RAG flips to the right page at question time and lets the model read the exact rule before writing its answer.",
          "Updating knowledge becomes cheap and instant: refresh the document index when policies change, with zero retraining required.",
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "Question",
      "Find policy",
      "Read evidence",
      "Cite answer"
    ],
    "details": [
      "The user asks a question such as “Can I return this after a week?”",
      "Search embeds the question and pulls the top matching passages (e.g. 10-day return rule).",
      "The retrieved chunk is injected right into the prompt alongside clear grounding instructions.",
      "The LLM writes a concise answer referencing the rule ID or page number — or returns unknown if absent."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Checking a return policy"
  },
  {
    "type": "p",
    "text": "Prompt — A student asks “Can I return this after a week?” The shop policy says returns are accepted within 10 days with a receipt."
  },
  {
    "type": "p",
    "text": "Output — Yes, after 7 days you are within the 10-day window. Bring the receipt. Both the time limit and condition come from the policy."
  },
  {
    "type": "h2",
    "text": "8.2 How would you build a chat assistant for a college handbook?",
    "id": "p8-s2"
  },
  {
    "type": "p",
    "text": "The handbook is 200 pages long. A student asks “Can I renew a reserved book?” Sending the entire handbook for every question wastes context and can bury the relevant exception. Split RAG cleanly into two phases:"
  },
  {
    "type": "list",
    "variant": "cards",
    "items": [
      "Indexing time (before users ask) — Split the handbook by headings while keeping each rule and its exceptions together, save page numbers, embed each chunk, and store it in an index.",
      "Query time (while users wait) — Embed the question, retrieve the top matching chunks (e.g. page 18), and pass those exact passages to the LLM to write a cited reply."
    ]
  },
  {
    "type": "h3",
    "text": "8.3 Where do you look if the answer is wrong?"
  },
  {
    "type": "table",
    "headers": [
      "Symptom",
      "Where the bug lives",
      "What to fix"
    ],
    "rows": [
      [
        "Page 18 was never retrieved",
        "Retrieval / Index",
        "Improve embeddings, add BM25 hybrid search, or rerank"
      ],
      [
        "Rule found, exception cut off",
        "Chunking boundaries",
        "Split by headings/paragraphs or increase overlap"
      ],
      [
        "Whole rule visible, wrong reply",
        "Prompt / Generation",
        "Tighten instructions, allow abstention, check temp"
      ]
    ]
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p8-s3"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "Chunking → Keep “Renew once” and “except reserved books” together. Splitting off the exception can reverse the advice.",
      "Retrieval → “Can I renew a reserved book?” should bring back R2 even when R1 also mentions books.",
      "Update → If the limit changes from four to six, replace R1 and refresh its index entry. Check that the old copy is gone."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p8-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "What is a chunk?",
    "blocks": [
      {
        "type": "p",
        "text": "A chunk is a smaller passage cut from a larger document for search. Keep a rule and its exceptions together so the model sees both."
      }
    ]
  },
  {
    "type": "details",
    "summary": "How would you handle a missing policy?",
    "blocks": [
      {
        "type": "p",
        "text": "Say the available material does not answer the question. Ask for the policy or direct the user to a suitable source. Do not invent a deadline."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Try “What is the library parking fee?” Why might the answer look relevant but be useless?",
    "blocks": [
      {
        "type": "p",
        "text": "Library matches R3, which contains no parking price. A shared word is weak evidence. Add an answerability check and include questions with no supporting document in evaluation."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p8-s5"
  },
  {
    "type": "details",
    "summary": "Quick check: If page 18 is missing from the prompt, what should you inspect first? (Font size, Index & retrieval ranking, or Output length)",
    "blocks": [
      {
        "type": "p",
        "text": "Index contents and retrieval ranking. Always verify that the right evidence reached the model before tweaking generation prompts or output length."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p8-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "Retrieval-augmented generation (RAG) gives a generator relevant passages at question time. Think of an open-book exam. First find the right page, then answer from it."
      },
      {
        "type": "p",
        "text": "At indexing time, extract clean text, split it into meaningful chunks, keep source IDs and versions, compute embeddings and store them. At question time, retrieve the top k candidates and optionally rerank them with a model that reads each question and passage together."
      },
      {
        "type": "p",
        "text": "Pass the best evidence to the generator with the question. Show sources alongside the answer. If evidence is missing, return unknown. The exercise below uses keyword overlap and quotes the passage so you can inspect retrieval separately."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "import re\ndocs = {\"R1\":\"Members can borrow four books.\",\n        \"R2\":\"Renew a book once unless it is reserved.\",\n        \"R3\":\"The library opens at 9 am.\"}\ndef terms(s):\n    return set(re.findall(r\"[a-z]+\", s.lower())) - set(\n        \"the can i a it is at how many do what\".split())\ndef search(q):\n    hits = [(len(terms(q)&terms(t)), key) for key,t in docs.items()]\n    score, key = max(hits)\n    return (key, docs[key]) if score else (None,\"unknown\")\nfor q in [\"Can I renew a reserved book?\", \"Parking?\", \"Keep longer?\"]:\n    print(q, search(q))"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "Can I renew a reserved book? ('R2', 'Renew a book once unless it is reserved.')\nParking? (None, 'unknown')\nKeep longer? (None, 'unknown')"
          }
        ]
      },
      {
        "type": "details",
        "summary": "Quick recap — Try “What is the library parking fee?” Why might the answer look relevant but be useless?",
        "blocks": [
          {
            "type": "p",
            "text": "Library matches R3, which contains no parking price. A shared word is weak evidence. Add an answerability check and include questions with no supporting document in evaluation."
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
