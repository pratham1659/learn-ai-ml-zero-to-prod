# Generative AI Research Papers

A curated list of foundational research papers for Generative AI and sequence modeling, with simple explanations.

---

## 1. Understanding LSTM — A Tutorial into Long Short-Term Memory Recurrent Neural Networks

- **Authors:** Ralf C. Staudemeyer, Eric Rothstein Morris (2019)
- **Paper Link:** [arXiv:1909.09586 (PDF)](https://arxiv.org/pdf/1909.09586)

### Simple Context
> **Analogy — Smart Notepad with an Eraser & Highlighter:**  
> A standard RNN has short-term memory—it forgets earlier words in a long sentence. An **LSTM** acts like a notepad with three gates: an **input gate** (what to write), a **forget gate** (what to erase), and an **output gate** (what to read out now).

* **What it covers:** Traces how LSTMs evolved from early RNNs, cleans up notation inconsistencies from older papers, and explains how memory cells solve the vanishing gradient problem.
* **Why it matters for GenAI:** LSTMs were the backbone of early text generation and sequence-to-sequence models before Transformers replaced recurrence with self-attention.

---

## 2. Gate-Variants of Gated Recurrent Unit (GRU) Neural Networks

- **Authors:** Rahul Dey, Fathi M. Salem (2017)
- **Paper Link:** [arXiv:1701.05923 (PDF)](https://arxiv.org/pdf/1701.05923)

### Simple Context
> **Analogy — Compact Two-Dial Control Panel:**  
> If an LSTM is a 3-gate control board, a **GRU** simplifies it into 2 dials (**update** and **reset** gates). This paper tests even leaner GRU variants by trimming extra parameters inside those gates—like removing redundant switches on a dashboard while keeping the same driving performance.

* **What it covers:** Evaluates three parameter-reduced GRU gate variants on benchmarks like MNIST and IMDB, showing competitive accuracy with lower compute cost.
* **Why it matters for GenAI:** GRUs offered a faster, lighter alternative to LSTMs for sequence modeling and text tasks when training compute and parameter efficiency mattered.

---

## 3. Attention Is All You Need

- **Authors:** Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin (2017)
- **Paper Link:** [arXiv:1706.03762 (PDF)](https://arxiv.org/pdf/1706.03762)

### Simple Context
> **Analogy — Reading a Full Page at Once Instead of Word-by-Word:**  
> RNNs and LSTMs read a sentence one word at a time like looking through a keyhole. The **Transformer** looks at the entire sentence simultaneously using **self-attention**, instantly connecting related words (like `"it"` -> `"the server"`) no matter how far apart they are.

* **What it covers:** Introduces the **Transformer** architecture built entirely on multi-head self-attention and positional encodings, replacing recurrence and convolutions for parallel training.
* **Why it matters for GenAI:** This is the foundational architecture behind modern LLMs (GPT, BERT, T5, Claude, Gemini, Llama).
