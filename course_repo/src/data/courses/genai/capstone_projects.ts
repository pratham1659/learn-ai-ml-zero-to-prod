import type { Module } from '../../../types/course';

export const genaiCapstoneProjectsModule: Module = {
  id: "genai-capstone-projects",
  order: 12,
  title: "Capstone Projects & Glossary",
  shortTitle: "Capstone Projects",
  description: "Nine progressive portfolio projects from a beginner next-word predictor through RAG, local chatbots, LangGraph agents, MCP assistants, LoRA fine-tuning, and a production app \u2014 plus a full quick glossary.",
  tone: "accent",
  lessons: [
    {
      id: "genai-cap-all-projects",
      moduleId: "genai-capstone-projects",
      order: 1,
      title: "Projects you should build",
      shortTitle: "9 Capstone Projects",
      duration: "5 min read",
      tagline: "All nine portfolio projects with descriptions and demo challenges from beginner through production.",
      analogy: { title: "Capstone Projects", body: "All nine portfolio projects with descriptions and demo challenges from beginner through production." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for 9 Capstone Projects", options: ['Read complete'], correctIndex: 0, explanation: "All nine portfolio projects with descriptions and demo challenges from beginner through production." },
      blogDoc: {
        sectionLabel: "Capstone Projects",
        difficulty: "Beginner",
        readTime: "5 min read",
        leadParagraphs: [
          "Build these nine portfolio projects progressively as you move through the course: start with the next-word predictor after LLM Foundations, build the summarizer and semantic search engine after Embeddings & Prompting, combine them into Chat with PDF during RAG, and keep extending the same app through Agents, Fine-Tuning, and Deployment.",
        ],
        richBlocks: [
  {
    "type": "h2",
    "text": "1. Next-word predictor",
    "id": "projects-s2"
  },
  {
    "type": "p",
    "text": "Count how often words follow “I like” in 20 short sentences. Convert counts to probabilities and sample a continuation."
  },
  {
    "type": "p",
    "text": "Demo challenge — Add an unseen phrase and explain what your model does when it has no examples."
  },
  {
    "type": "h2",
    "text": "2. AI text summarizer",
    "id": "projects-s3"
  },
  {
    "type": "p",
    "text": "Send a short article to a local or hosted model. Ask for three bullets with names and dates preserved."
  },
  {
    "type": "p",
    "text": "Demo challenge — Compare the summary against the article and mark every unsupported detail."
  },
  {
    "type": "h2",
    "text": "3. Semantic search engine",
    "id": "projects-s4"
  },
  {
    "type": "p",
    "text": "Embed 20 short FAQs and rank them by cosine similarity. Show the three closest passages."
  },
  {
    "type": "p",
    "text": "Demo challenge — Compare exact keywords and embeddings on five paraphrased questions."
  },
  {
    "type": "h2",
    "text": "4. Chat with PDF",
    "id": "projects-s5"
  },
  {
    "type": "p",
    "text": "Extract pages from a handbook, split by heading, keep page numbers and retrieve passages before writing an answer."
  },
  {
    "type": "p",
    "text": "Demo challenge — Display a page citation and demonstrate one question the handbook cannot answer."
  },
  {
    "type": "h2",
    "text": "5. Private local chatbot",
    "id": "projects-s6"
  },
  {
    "type": "p",
    "text": "Use a local model runner such as Ollama with a local embedding model and local document index. Start with fictional documents."
  },
  {
    "type": "p",
    "text": "Demo challenge — After downloading all required models, disconnect the network and check that a new question still works. Inspect where history is stored."
  },
  {
    "type": "h2",
    "text": "6. AI research assistant",
    "id": "projects-s7"
  },
  {
    "type": "p",
    "text": "Use a LangGraph workflow to plan a question, search approved sources and draft a short answer with links."
  },
  {
    "type": "p",
    "text": "Demo challenge — Show how it handles two sources that disagree and limit the number of search steps."
  },
  {
    "type": "h2",
    "text": "7. Personal AI assistant",
    "id": "projects-s8"
  },
  {
    "type": "p",
    "text": "Expose a calendar lookup and a reminder draft through tools. Try MCP to connect them. Keep preferences separate from temporary chat history."
  },
  {
    "type": "p",
    "text": "Demo challenge — Demonstrate a request that needs clarification and show the confirmation step before saving a reminder."
  },
  {
    "type": "h2",
    "text": "8. Fine-tuned domain chatbot",
    "id": "projects-s9"
  },
  {
    "type": "p",
    "text": "Collect approved examples for a specialist writing task. Compare a few-shot prompt with a LoRA adaptation on unseen inputs."
  },
  {
    "type": "p",
    "text": "Demo challenge — Report format adherence and factual errors for both approaches. Explain whether extra training was worth it."
  },
  {
    "type": "h2",
    "text": "9. End-to-end AI application",
    "id": "projects-s10"
  },
  {
    "type": "p",
    "text": "Wrap the PDF assistant in FastAPI, add a small interface and package it with Docker. Record response time and retrieval failures."
  },
  {
    "type": "p",
    "text": "Demo challenge — Show a working request, an unavailable model and a missing document. Include setup instructions and measured results in your README."
  }
],
      },
    },    {
      id: "genai-quick-glossary",
      moduleId: "genai-capstone-projects",
      order: 2,
      title: "Quick glossary",
      shortTitle: "Quick Glossary",
      duration: "2 min read",
      tagline: "Plain-English definitions for core AI, ML, and GenAI terms.",
      analogy: { title: "Capstone Projects", body: "Plain-English definitions for core AI, ML, and GenAI terms." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for Quick Glossary", options: ['Read complete'], correctIndex: 0, explanation: "Plain-English definitions for core AI, ML, and GenAI terms." },
      blogDoc: {
        sectionLabel: "Capstone Projects",
        difficulty: "Beginner",
        readTime: "2 min read",
        leadParagraphs: [],
        richBlocks: [
  {
    "type": "p",
    "text": "Algorithm — A sequence of steps for solving a problem."
  },
  {
    "type": "p",
    "text": "Model — A program or mathematical rule that produces predictions."
  },
  {
    "type": "p",
    "text": "Dataset — A collection of examples."
  },
  {
    "type": "p",
    "text": "Parameter — A number a model can learn during training."
  },
  {
    "type": "p",
    "text": "Inference — Using a trained model to make a prediction."
  },
  {
    "type": "p",
    "text": "LLM — Large language model, a model trained on large amounts of text to process and generate language."
  },
  {
    "type": "p",
    "text": "Vector — An ordered list of numbers."
  },
  {
    "type": "p",
    "text": "Matrix — A rectangular table of numbers."
  },
  {
    "type": "p",
    "text": "Tensor — An array of numbers with one or more axes, or even a single number."
  },
  {
    "type": "p",
    "text": "Loss — A number measuring how wrong a prediction is."
  },
  {
    "type": "p",
    "text": "Gradient — A guide to how loss changes as parameters change."
  },
  {
    "type": "p",
    "text": "Context window — The amount of text a model can handle at once, measured in tokens."
  },
  {
    "type": "p",
    "text": "Softmax — A calculation that turns scores into probabilities adding up to one."
  },
  {
    "type": "p",
    "text": "Hallucination — A plausible sounding claim that is false or unsupported."
  },
  {
    "type": "p",
    "text": "Retrieval — Finding existing information relevant to a question."
  },
  {
    "type": "p",
    "text": "Index — A structure that helps locate information quickly."
  },
  {
    "type": "p",
    "text": "API endpoint — An address where a program can send a particular request."
  },
  {
    "type": "p",
    "text": "Python — A programming language used for the examples."
  }
],
      },
    }
  ],
};
