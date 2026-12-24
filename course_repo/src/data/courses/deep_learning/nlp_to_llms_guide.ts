import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'lab.py', snippet: '' };

function makeNlpLesson(
  moduleId: string,
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId,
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
    code: blogDoc.code ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

const nlpModule: Module = {
  id: 'dl-nlp-foundations',
  order: 4,
  title: 'Natural Language Processing',
  shortTitle: 'NLP Foundations',
  description:
    'Start with a movie review: preprocessing, stop-word negation traps, Bag of Words & bigrams, TF-IDF math, Word2Vec/GloVe embeddings, and a classifier project brief.',
  tone: 'lavender',
  lessons: [
    makeNlpLesson(
      'dl-nlp-foundations',
      'dl-nlp-13-1-read-review',
      1,
      'How does a computer read a review?',
      'Reading a Review',
      'Start with a movie review and distinguish classification, extraction, and aspect-based sentiment.',
      {
        sectionLabel: 'NLP Foundations',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'Natural language processing (NLP) is the field of building systems that analyse, understand or generate human language.',
        leadParagraphs: [
          'Imagine a movie app receives 5,000 reviews overnight. You want to know whether viewers enjoyed the ending. A star rating describes the whole movie. The review “Beautiful acting, but the ending was awful” tells you something much more specific.',
        ],
        callout: {
          kind: 'note',
          title: 'How to practise · NLP to LLMs study guide',
          body: 'Predict each result before you open it. Copy the Python 3 examples into Jupyter to change the inputs — they use only the standard library. Project briefs are independent builds.',
        },
        richBlocks: [
          {
            type: 'flow',
            steps: ['Raw review', 'Split into tokens', 'Represent as numbers', 'Predict sentiment'],
            details: [
              'Start from raw text like “Beautiful acting, but the ending was awful”.',
              'Break the sentence into words or subword pieces.',
              'Convert tokens into counts, TF-IDF weights, or dense embeddings.',
              'Return a label, extracted phrase, or aspect-level sentiment.',
            ],
          },
          { type: 'h3', text: 'Example 1 — One sentence, three tasks' },
          {
            type: 'p',
            text: 'Prompt — “The acting was brilliant, but the ending was awful.”',
          },
          {
            type: 'p',
            text: 'Classification assigns a label such as mixed. Extraction pulls out “acting” and “ending”. Aspect-based sentiment links each subject to its opinion, giving acting → positive and ending → negative. A single positive or negative label loses part of the story.',
          },
          {
            type: 'p',
            text: 'Before choosing a model, decide what you need to return. If you want to count unhappy viewers, use labels. If you want to know why they were unhappy, keep the supporting phrases.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-nlp-foundations',
      'dl-nlp-13-2-preprocessing',
      2,
      'Which parts of a sentence should we keep?',
      'Preprocessing & Negation',
      'Understand why dropping stop words like “not” flips sentiment, plus stemming vs lemmatization.',
      {
        sectionLabel: 'NLP Foundations',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'Preprocessing prepares text for a task. Tokenization divides it into smaller units, such as words or pieces of words.',
        leadParagraphs: [
          'Start with “I did NOT enjoy this movie!!!”. Lowercasing gives “i did not enjoy this movie!!!”. A simple word tokenizer produces [i, did, not, enjoy, this, movie]. The punctuation is gone, so we have already lost some emphasis.',
        ],
        widget: 'nlp-negation-demo',
        richBlocks: [
          { type: 'h3', text: 'Example 2 — The word that reverses the result' },
          {
            type: 'p',
            text: 'Stop words are frequent words that a search system may choose to ignore. Remove “i”, “did” and “this” and you get “not enjoy movie”. Remove “not” as well and the negative review begins to look positive.',
          },
          { type: 'h2', text: 'Stemming and lemmatization', id: 'nlp13-2-stem' },
          {
            type: 'p',
            text: 'A stemmer strips parts of words using rules. It may turn “studies” into “studi”. A lemmatizer tries to return a dictionary form, such as “study”. With the right grammatical information, it can map “was” to “be”. Both can help match related words in a search index.',
          },
          {
            type: 'p',
            text: 'Keep the original text too. Lowercasing “US” to “us” changes the meaning. When using a pretrained transformer, start with its own tokenizer and expected input format. A word can become multiple subword tokens, each with its own vocabulary ID.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-nlp-foundations',
      'dl-nlp-13-3-bow-ngrams',
      3,
      'How can we count meaning?',
      'Bag of Words & N-Grams',
      'See what word counts capture across documents — and how bigrams recover short stretches of word order.',
      {
        sectionLabel: 'NLP Foundations',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'Bag of Words represents a document by the number of times each vocabulary item appears. An n-gram is a sequence of n adjacent items.',
        leadParagraphs: [
          'Choose the vocabulary [good, movie, bad]. “Good good movie” becomes [2, 1, 0]. “Bad movie” becomes [0, 1, 1]. Both vectors put movie in the second position, so a classifier can compare the same feature across documents.',
        ],
        richBlocks: [
          {
            type: 'p',
            text: 'Now compare “dogs chase cats” with “cats chase dogs”. Both have the same word counts. Bigrams preserve short stretches of order. The first contains “dogs chase” and “chase cats”. The second contains “cats chase” and “chase dogs”. Longer sequences preserve more context but occur less often.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'See what the counts forget',
                code: `from collections import Counter
for text in ["dogs chase cats", "cats chase dogs"]:
    words = text.split()
    print(sorted(Counter(words).items()))
    print(list(zip(words, words[1:])))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `[('cats', 1), ('chase', 1), ('dogs', 1)]
[('dogs', 'chase'), ('chase', 'cats')]
[('cats', 1), ('chase', 1), ('dogs', 1)]
[('cats', 'chase'), ('chase', 'dogs')]`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-nlp-foundations',
      'dl-nlp-13-4-tfidf',
      4,
      'Why does TF-IDF give some words more weight?',
      'TF-IDF Weighting',
      'Compute term frequency × inverse document frequency by hand and watch common words shrink toward zero.',
      {
        sectionLabel: 'NLP Foundations',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'Term frequency–inverse document frequency (TF-IDF) rewards words that occur in one document but are uncommon across the collection.',
        leadParagraphs: [
          'Take three reviews. A says “movie funny funny”. B says “movie slow”. C says “movie slow”. Which word best distinguishes A? Movie appears everywhere, while funny appears only in A.',
        ],
        richBlocks: [
          {
            type: 'p',
            text: 'For this exercise, term frequency is the raw count. Document frequency counts documents containing the word, even if it occurs twice in one document. Use IDF = ln(total documents ÷ documents containing the word). The natural logarithm compresses large ratios.',
          },
          {
            type: 'p',
            text: 'In A, movie scores 1 × ln(3/3) = 0. Funny scores 2 × ln(3/1) ≈ 2.20. In B, slow scores 1 × ln(3/2) ≈ 0.41. Libraries may smooth the formula or normalise vectors, so their exact values can differ.',
          },
          {
            type: 'bars',
            title: 'TF-IDF in this tiny collection',
            items: [
              { label: 'movie in A · 0', pct: 0 },
              { label: 'slow in B · 0.405', pct: 18.43 },
              { label: 'funny in A · 2.197', pct: 100 },
            ],
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'tfidf_demo.py',
                code: `from math import log
reviews = ["movie funny funny", "movie slow", "movie slow"]
for word in ["movie", "slow", "funny"]:
    df = sum(word in r.split() for r in reviews)
    scores = [round(r.split().count(word)*log(len(reviews)/df), 3)
              for r in reviews]
    print(word, scores)`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `movie [0.0, 0.0, 0.0]
slow [0.0, 0.405, 0.405]
funny [2.197, 0.0, 0.0]`,
                  },
                ],
              },
            ],
          },
          {
            type: 'details',
            summary: 'If a word appears in every document, does it always have zero weight?',
            blocks: [
              {
                type: 'p',
                text: 'Only under the unsmoothed formula used here. Some implementations add a constant. A low IDF means the word is common across documents, not that it is meaningless.',
              },
            ],
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-nlp-foundations',
      'dl-nlp-13-5-embeddings',
      5,
      'How do embeddings capture related words?',
      'Word2Vec & GloVe',
      'Move from sparse counts to static dense embeddings (Word2Vec, GloVe) and build the Movie Review Classifier project.',
      {
        sectionLabel: 'NLP Foundations',
        difficulty: 'Beginner',
        readTime: '4 min read',
        definition:
          'An embedding is a learned list of numbers. Similar contexts can teach a model that different words play similar roles.',
        leadParagraphs: [
          'Imagine reading “I drank tea from a cup” and “I drank coffee from a mug”. Even without a dictionary, you might guess tea and coffee are related. Word2Vec learns from local word neighbourhoods. Its skip-gram variant uses a central word to predict nearby words. CBOW uses surrounding words to predict a central word.',
        ],
        richBlocks: [
          {
            type: 'p',
            text: 'GloVe starts with how frequently pairs of words appear near one another across a collection. It learns vectors whose relationships reflect those counts. Both classic approaches usually give each vocabulary entry one fixed vector.',
          },
          { type: 'h3', text: 'Example 3 — One spelling, two meanings' },
          {
            type: 'p',
            text: '“Open a bank account” and “sit on a river bank” share the word bank. A static lookup starts with the same vector for both. A contextual model uses the words around bank to build different internal representations. The Transformer module shows the calculation behind that mixing.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'nlp13-5-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — When would you start with TF-IDF instead of embeddings?',
            blocks: [
              {
                type: 'p',
                text: 'For a small document search tool with exact product codes, TF-IDF offers a fast, interpretable baseline. Add semantic retrieval when users paraphrase and compare both on real queries.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Can a high TF-IDF score tell you a review is positive?',
            blocks: [
              {
                type: 'p',
                text: 'No. Both “awful” and “excellent” can be distinctive. You need labelled examples or another way to connect the words to sentiment.',
              },
            ],
          },
          { type: 'h2', text: 'Project brief · Movie review classifier', id: 'nlp13-project' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Start with a labelled IMDB review CSV. Inspect the column names and a few examples. Remove duplicate reviews before splitting into training and held-out groups. Learn the vocabulary and IDF from training reviews only.',
              'Train logistic regression, a classifier that turns a weighted score into a probability. Compare word counts, TF-IDF and TF-IDF with bigrams using the same split. Keep negation words.',
              'Show the number correct out of every 100 held-out reviews and five mistakes. Include “not good” and a sarcastic sentence. Explain which errors need more context.',
            ],
          },
        ],
        crossLink: {
          label: 'Contextual “bank” & Causal Masking',
          description: 'See how attention differentiates “river bank” from “bank account”.',
          lessonId: 'dl-bank-and-causal-mask',
        },
      }
    ),
  ],
};

const seqModelsModule: Module = {
  id: 'dl-counts-to-lms',
  order: 5,
  title: 'From Word Counts to Language Models',
  shortTitle: 'Counts to RNN/LSTM',
  description:
    'Trace the road from bigram next-word counting to RNNs, vanishing gradients, LSTM/GRU gates, and Seq2Seq translation leading to attention.',
  tone: 'lavender',
  lessons: [
    makeNlpLesson(
      'dl-counts-to-lms',
      'dl-lm-14-1-next-word',
      1,
      'How can a model guess the next word?',
      'N-Gram Language Models',
      'Estimate next-word probabilities from bigram counts and understand why longer contexts run sparse.',
      {
        sectionLabel: 'Language Models',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'A language model assigns probabilities to sequences. A next-word model estimates which word might follow the words already seen.',
        leadParagraphs: [
          'Suppose you see “I love tea” twice, “I love coffee” once and “I drink water” once. The word love has three observed continuations. Tea follows twice, so the estimated probability is 2/3. Coffee gets 1/3. Water gets zero because it never followed love here.',
        ],
        richBlocks: [
          {
            type: 'bars',
            title: 'After the word love · percent',
            items: [
              { label: 'tea · 66.67%', pct: 100 },
              { label: 'coffee · 33.33%', pct: 50 },
              { label: 'water · 0%', pct: 0 },
            ],
          },
          {
            type: 'p',
            text: 'A bigram model remembers only the previous word. A trigram model can use two. “I love” and “They love” can now produce different guesses. There is a trade-off. The longer the exact history, the fewer examples you tend to find. A fallback to a shorter history is called backoff.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'bigram_counts.py',
                code: `from collections import Counter, defaultdict
next_words = defaultdict(Counter)
for sentence in ["I love tea", "I love tea", "I love coffee", "I drink water"]:
    words = sentence.lower().split()
    for left, right in zip(words, words[1:]):
        next_words[left][right] += 1
for prompt in ["i", "love", "prefer"]:
    counts = next_words[prompt]
    print(prompt, {w: round(n/sum(counts.values()), 3)
                   for w,n in counts.items()} or "unseen")`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `i {'love': 0.75, 'drink': 0.25}
love {'tea': 0.667, 'coffee': 0.333}
prefer unseen`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-counts-to-lms',
      'dl-lm-14-2-rnn',
      2,
      'How does an RNN remember earlier words?',
      'RNNs & Vanishing Signal',
      'Follow how a recurrent hidden state carries context step by step — and watch repeated multiplication shrink early signals.',
      {
        sectionLabel: 'Language Models',
        difficulty: 'Beginner–Intermediate',
        readTime: '3 min read',
        definition:
          'A recurrent neural network (RNN) reads a sequence one step at a time. Its hidden state is a changing set of numbers that carries information forward.',
        leadParagraphs: [
          'Imagine taking a phone message when you can only keep a short summary. Every new sentence forces you to update the summary. An RNN similarly combines the current input with the previous state using the same learned rule at each step.',
        ],
        widget: 'rnn-memory-decay',
        richBlocks: [
          {
            type: 'flow',
            steps: ['“not” + old state', 'Updated state', 'Read “very”', 'Read “good”', 'Prediction'],
            details: [
              'Combines the current token “not” with the previous hidden summary.',
              'Writes a new hidden state carrying the negation forward.',
              'Updates the state again as “very” arrives.',
              'Updates the state with “good” while risking fading “not”.',
              'Outputs next-word or sentiment prediction from the final state.',
            ],
          },
          { type: 'h3', text: 'Example — Watch an early signal fade' },
          {
            type: 'p',
            text: 'Use a toy update, new state = 0.5 × old state + input. Set the first input to 1 and all later inputs to 0. The state goes from 1 to 0.5 to 0.25 to 0.125. After eight updates, only about 0.004 remains. Real networks use vectors, learned weights and nonlinear functions.',
          },
          {
            type: 'p',
            text: 'During training, the model also needs to send credit or blame backwards through earlier steps. Repeated multiplication by small derivatives can shrink this learning signal. This is the vanishing gradient problem. The slider illustrates repeated multiplication. The forward state and the training gradient are separate quantities.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-counts-to-lms',
      'dl-lm-14-3-lstm-gru',
      3,
      'What did LSTM and GRU improve?',
      'LSTM & GRU Gates',
      'See how forget, input, output, update, and reset gates protect long-range subjects like “keys ... are”.',
      {
        sectionLabel: 'Language Models',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A gate is a learned control that lets more or less information pass. LSTM and GRU are recurrent architectures that use gates to manage memory.',
        leadParagraphs: [
          'Imagine reading “The keys to the very old cabinet near the stairs are missing.” To choose “are”, keep the plural subject keys even as singular nouns like cabinet arrive.',
        ],
        richBlocks: [
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Forget gate (LSTM) — Decides how much of the existing cell state to keep.',
              'Input gate (LSTM) — Controls how much proposed new content to add into the cell state.',
              'Output gate (LSTM) — Chooses what part of the updated memory to expose.',
              'Update & reset gates (GRU) — Blend old/proposed states and combine memory with hidden state.',
            ],
          },
          {
            type: 'p',
            text: 'If a memory value is 0.8, the forget gate keeps 0.9 of it and the input gate admits 0.2 of a candidate worth 0.5, the new value is 0.9 × 0.8 + 0.2 × 0.5 = 0.82. This example follows one coordinate of the cell state.',
          },
          {
            type: 'p',
            text: 'Both designs help long-range learning, and both still process recurrent steps in order.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-counts-to-lms',
      'dl-lm-14-4-seq2seq-attention',
      4,
      'Why did translation lead to attention?',
      'Seq2Seq to Attention',
      'Learn why squeezing a whole sentence into one vector broke translation — and build the Next-word predictor project.',
      {
        sectionLabel: 'Language Models',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'Sequence-to-sequence learning maps one ordered list to another, often of a different length. An encoder reads the input. A decoder produces the output.',
        leadParagraphs: [
          'Translate “I like tea” into “मुझे चाय पसंद है”. The word tea occurs last in English but चाय comes second in Hindi. Copying positions would fail.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['English input', 'Encoder states', 'Decoder chooses relevant states', 'Hindi output'],
            details: [
              'Reads the full source phrase “I like tea”.',
              'Keeps a hidden state vector for every input word instead of discarding earlier ones.',
              'At each target step, attention assigns high weight to the relevant source state (e.g. चाय → tea).',
              'Emits the translated sequence in target-language word order.',
            ],
          },
          {
            type: 'p',
            text: 'Early recurrent encoder-decoder models often compressed the entire sentence into a final state. This is like asking a translator to close a long book before translating it. Attention lets the decoder revisit individual encoder states for every output step. When generating चाय, it can assign a large weight to tea.',
          },
          {
            type: 'p',
            text: 'Transformers brought attention into the processing of the sequence itself. During training many token positions can be processed together. Generating a new answer one token at a time still depends on previous choices.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'dl14-4-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why can’t we just increase the n-gram size?',
            blocks: [
              {
                type: 'p',
                text: 'There are many possible long histories. Most have few observations or none. Learned representations help share information between similar contexts.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Does an LSTM solve every long-memory problem?',
            blocks: [
              {
                type: 'p',
                text: 'No. Gates help keep useful information and gradients, but the state has limited capacity and each recurrent step still depends on the previous one.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — What is the difference between an encoder and a decoder?',
            blocks: [
              {
                type: 'p',
                text: 'An encoder builds representations of the input. A generative decoder predicts output tokens. In translation the output order and length can differ from the source.',
              },
            ],
          },
          { type: 'h2', text: 'Project brief · Next-word predictor', id: 'dl14-project' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Train the count model above on 30 original sentences. Reserve five more sentences to evaluate it. Build a second version that uses two previous words.',
              'When the longer context has no match, fall back to a bigram. Count how often this happens. Keep a clear response for an entirely unseen word.',
              'Compare both versions on the same five prompts. Display the top three guesses and their counts. Explain one case where longer context helps and one where it makes data sparse.',
            ],
          },
        ],
      }
    ),
  ],
};

const transformerWalkthroughModule: Module = {
  id: 'dl-inside-transformer',
  order: 6,
  title: 'Inside a Transformer (Step by Step)',
  shortTitle: 'Inside a Transformer',
  description:
    'Trace embeddings, positions, hand-calculated Q/K/V attention, causal masks, pre-norm residual blocks, encoder/decoder families, and a PyTorch mini-transformer brief.',
  tone: 'lavender',
  lessons: [
    makeNlpLesson(
      'dl-inside-transformer',
      'dl-tf-15-1-pipeline',
      1,
      'What happens to a sentence inside a transformer?',
      'Token IDs to Logits',
      'Follow “The cat slept” from vocabulary IDs through embedding lookup and position vectors.',
      {
        sectionLabel: 'Inside a Transformer',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A transformer is a neural network that uses attention to mix information between positions in a sequence. We will follow a decoder that predicts the next token.',
        leadParagraphs: [
          'Take “The cat slept”. For this lesson, each word is one token. Imagine the vocabulary assigns IDs [7, 42, 16]. ID 42 is a lookup key. It gives the model no reason to believe cat is six times as important as the word with ID 7.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Token IDs', 'Embeddings and position', 'Repeated transformer blocks', 'Vocabulary scores', 'Next token'],
            details: [
              'Words become arbitrary integer lookup keys such as [7, 42, 16].',
              'Looks up row vectors (3 × 4 matrix) and adds positional information.',
              'Each block mixes across positions (attention) and transforms per position (FFN).',
              'Projects the final position into one raw score per vocabulary item.',
              'Softmax converts scores into probabilities and selects the next token.',
            ],
          },
          {
            type: 'p',
            text: 'An embedding table with 100 words and four numbers per word has shape 100 × 4. Looking up three words produces a 3 × 4 matrix. A row represents a position. A column is one learned feature. The block takes three rows of four numbers and returns three updated rows of four numbers.',
          },
          { type: 'h2', text: 'Why position matters', id: 'tf15-1-pos' },
          {
            type: 'p',
            text: '“Dog bites man” and “Man bites dog” contain the same words. A model needs information about order. In a simple additive design, add a position vector to each word vector. If dog has [2, 1] and position one has [0, 0.1], the result is [2, 1.1]. Other designs encode relative positions by rotating queries and keys. Both approaches provide information about where words occur.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-inside-transformer',
      'dl-tf-15-2-qkv',
      2,
      'What are Query, Key and Value?',
      'Q, K & V by Hand',
      'Calculate dot product, scaling, softmax shares, and weighted value mixing by hand and interactively.',
      {
        sectionLabel: 'Inside a Transformer',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A query describes what the current position is looking for. A key describes what a position can match. A value contains the information it can contribute.',
        leadParagraphs: [
          'Imagine looking for a book in a library. Your search phrase is the query, catalogue entries are keys and book contents are values. You compare the phrase with the catalogue, then read more from the strongest matches.',
        ],
        widget: 'attention-score-demo',
        richBlocks: [
          {
            type: 'p',
            text: 'In self-attention, the same sequence supplies all three. Each token representation is multiplied by three different learned matrices to produce its query, key and value. The numbers are learned through training. We choose tiny numbers here so you can trace every operation.',
          },
          { type: 'h3', text: 'Example — Calculate attention by hand' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Step 1 (Dot product) — q = 1 with keys [2, 0] gives raw scores 1 × 2 = 2 and 1 × 0 = 0.',
              'Step 2 (Scale) — Divide by √d_k. Here √1 = 1 so scores stay [2, 0]; larger dimensions prevent overly sharp softmax.',
              'Step 3 (Softmax) — e² ≈ 7.389 and e⁰ = 1 sum to 8.389, yielding shares ≈ 0.881 and 0.119.',
              'Step 4 (Mix values) — 0.881 × 10 + 0.119 × 5 ≈ 9.405 (9.404 full precision); equal scores yield 7.5.',
            ],
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'attention_hand_calc.py',
                code: `from math import exp, sqrt
q, keys, values = 1, [2, 0], [10, 5]
scores = [q*k/sqrt(1) for k in keys]
raw = [exp(s-max(scores)) for s in scores]
weights = [x/sum(raw) for x in raw]
print("Weights", [round(x, 3) for x in weights])
print("Mix", round(sum(w*v for w,v in zip(weights,values)), 3))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Weights [0.881, 0.119]
Mix 9.404`,
                  },
                ],
              },
            ],
          },
          {
            type: 'p',
            text: 'Subtracting the largest score before exponentiation keeps the numbers manageable. It does not change the final proportions because the same factor cancels from the numerator and denominator.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-inside-transformer',
      'dl-tf-15-3-causal-mask',
      3,
      'Which words can each position see?',
      'Causal Masking',
      'Block future tokens with a triangular mask so training never cheats by reading ahead.',
      {
        sectionLabel: 'Inside a Transformer',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A causal mask blocks access to future positions. During training, the correct continuation is already present in the sequence. The mask prevents the model from copying that answer.',
        leadParagraphs: [
          'At the row for cat, the model may read The and cat to predict slept. If it could see slept, the training task would be too easy. Masked scores are excluded before softmax, so their share is zero. The remaining shares still add up to one.',
        ],
        richBlocks: [
          {
            type: 'table',
            headers: ['Query ↓', 'The', 'cat', 'slept'],
            rows: [
              ['The', 'Visible', 'Blocked', 'Blocked'],
              ['cat', 'Visible', 'Visible', 'Blocked'],
              ['slept', 'Visible', 'Visible', 'Visible'],
            ],
          },
          {
            type: 'p',
            text: 'Self-attention means the queries and the keys come from the same sequence. It can be causal or bidirectional. Cross-attention uses queries from one sequence and keys and values from another. A translation decoder can use it to look back at the source sentence.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-inside-transformer',
      'dl-tf-15-4-block',
      4,
      'What else is inside a transformer block?',
      'Pre-Norm Block Anatomy',
      'Combine layer norm, multi-head attention, residual shortcuts, and feed-forward transforms inside one repeatable block.',
      {
        sectionLabel: 'Inside a Transformer',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A block combines attention, a small neural network applied to each position, shortcut connections and normalisation. Stacking blocks allows a model to repeatedly refine what each token represents.',
        leadParagraphs: [
          'Start with the token matrix X. Layer normalisation centres and rescales each token’s features, then applies learned scale and shift. This keeps the range of internal values easier to work with. A row [2, 4] has mean 3 and becomes approximately [−1, 1] before the learned adjustment.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Input', 'Normalise and attend', 'Add original input', 'Normalise and transform', 'Add previous result'],
            details: [
              'Starts with token matrix X of shape (seq_len × d_model).',
              'LayerNorm stabilizes scale, then multi-head attention mixes across positions.',
              'Residual skip connection adds X back (e.g. [2, 1] + [0.3, -0.2] = [2.3, 0.8]).',
              'LayerNorm + feed-forward network transforms each position identically.',
              'Second residual connection passes refined features to the next block.',
            ],
          },
          { type: 'h2', text: 'Follow one common pre-normalisation block', id: 'tf15-4-prenorm' },
          {
            type: 'p',
            text: 'Multi-head attention runs several separate query, key and value calculations. Imagine two heads producing [1, 2] and [3, 4]. Join them to get [1, 2, 3, 4], then use a learned projection to combine the features. Heads can learn different patterns without being assigned fixed jobs like “grammar head”.',
          },
          {
            type: 'p',
            text: 'A residual connection adds the attention result back to X. If one row starts at [2, 1] and the update is [0.3, −0.2], the result is [2.3, 0.8]. This gives earlier information and gradients a direct route through the network.',
          },
          {
            type: 'p',
            text: 'Normalise again. A feed-forward network expands the features, applies a nonlinear function and projects them back. It processes each position with the same learned function. Add its result through a second residual connection. Attention shares information across positions. The feed-forward step transforms the features within each position.',
          },
          {
            type: 'p',
            text: 'After the last block, a projection maps the final position to one score per vocabulary item. For a vocabulary of 100 tokens we get 100 scores. Softmax converts them to a distribution. Select one token, append it and repeat.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-inside-transformer',
      'dl-tf-15-5-architectures',
      5,
      'Which architecture should I choose?',
      'Encoder vs Decoder',
      'Compare BERT, GPT, and T5 families — plus 3 Q&As and the miniature PyTorch transformer brief.',
      {
        sectionLabel: 'Inside a Transformer',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'An encoder builds representations from the input. A decoder generates an output. Models can combine these components in different ways.',
        leadParagraphs: [
          'For extracting a sentiment label, an encoder can use words on both sides of “good”, including a later “but”. For free-form completion, a decoder can repeatedly extend a prompt. For translation, an encoder can read the entire source while a decoder writes the target. These are useful starting points, not strict limits on what the models can do.',
        ],
        richBlocks: [
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Transformer family',
              note: 'Match the visibility pattern to the task you are solving.',
              highlight: true,
              children: [
                { title: 'Encoder only · BERT', note: 'Read the input in both directions → predict a label' },
                { title: 'Decoder only · GPT', note: 'Use the visible prefix → predict the next token' },
                { title: 'Encoder and decoder · T5', note: 'Read the source → use cross-attention → write the target' },
              ],
            },
          },
          { type: 'h2', text: 'Interview Q&A', id: 'tf15-5-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why divide by the square root of the key dimension?',
            blocks: [
              {
                type: 'p',
                text: 'If independent coordinates have roughly unit variance, a sum of d products has variance around d. Dividing by √d keeps the scale more stable and reduces extremely peaked softmax outputs.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Can a masked transformer train in parallel?',
            blocks: [
              {
                type: 'p',
                text: 'Yes. During training the input sequence is known. A triangular mask enforces which entries each row can use while many rows are computed together. During generation the next input depends on the token just selected.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Why do we need a value if we already have a key?',
            blocks: [
              {
                type: 'p',
                text: 'The key helps decide where to look. The value is the content to combine. Separate learned projections let the model choose useful matching features independently of the information it passes on.',
              },
            ],
          },
          { type: 'h2', text: 'Project brief · Miniature transformer in PyTorch', id: 'tf15-project' },
          {
            type: 'list',
            ordered: true,
            items: [
              'After the hand calculation, create an embedding table for a character vocabulary. Use a batch of two sequences, each eight characters long, with 16 features per character. The input to a batch-first block has shape [2, 8, 16].',
              'Use two heads, a causal mask and a final linear layer mapping 16 features to the vocabulary size. Shift each training sequence one character to create the targets. Train to predict each following character.',
              'In evaluation mode, change the last input character. Earlier logits should remain the same within numerical tolerance. If they change, investigate the mask. Compare generated text before and after training.',
            ],
          },
        ],
      }
    ),
  ],
};

const trainingRunningModule: Module = {
  id: 'dl-training-running-llms',
  order: 7,
  title: 'Training and Running an LLM',
  shortTitle: 'Training & Running LLMs',
  description:
    'Cross-entropy pretraining, SFT vs RLHF vs DPO, interactive Temperature/Top-K/Top-P/Greedy decoding, KV cache budgets, 7B VRAM math, MoE, and the Final Interview.',
  tone: 'lavender',
  lessons: [
    makeNlpLesson(
      'dl-training-running-llms',
      'dl-llm-16-1-pretraining',
      1,
      'Where does a model get its first language skills?',
      'Pretraining & Loss',
      'Watch cross-entropy loss punish confident mistakes and train a tiny two-choice language model in pure Python.',
      {
        sectionLabel: 'Training & Running LLMs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'Pretraining teaches broad patterns by repeatedly predicting missing or upcoming information in large amounts of data. For a causal language model, each position predicts the token immediately after it.',
        leadParagraphs: [
          'Take “I love hot tea”. Inputs are [I, love, hot]. The matching targets are [love, hot, tea]. At the first position predict love using I. At the second predict hot using I love. At the third predict tea using I love hot. The causal mask makes it possible to compute all three training predictions in one forward pass.',
        ],
        richBlocks: [
          { type: 'h3', text: 'One sentence creates several learning examples' },
          {
            type: 'p',
            text: 'The model assigns probabilities to possible targets. Cross-entropy loss for a single correct token is −ln(probability of that token). A confident correct prediction costs little. A confident mistake costs a lot.',
          },
          {
            type: 'bars',
            title: 'Loss for the correct word tea · lower is better',
            items: [
              { label: 'Probability 10% · 2.303', pct: 100 },
              { label: 'Probability 50% · 0.693', pct: 30.09 },
              { label: 'Probability 90% · 0.105', pct: 4.56 },
            ],
          },
          {
            type: 'p',
            text: 'Backpropagation calculates how changes in the model’s weights would affect loss. An optimiser uses these gradients to update the weights. A batch is a group of examples processed together. An epoch is one pass through the training set. Evaluate on unseen examples to see whether the improvements transfer.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'Train one row of a tiny language model',
                code: `from math import exp, log
scores = [0.0, 0.0]
target = [3/4, 1/4]
for step in range(31):
    raw = [exp(x-max(scores)) for x in scores]
    p = [x/sum(raw) for x in raw]
    loss = -sum(t*log(v) for t,v in zip(target,p))
    if step in [0, 1, 5, 30]:
        print(step, "P(tea)", round(p[0],3), "loss", round(loss,3))
    scores = [s - 0.5*(v-t) for s,v,t in zip(scores,p,target)]`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `0 P(tea) 0.5 loss 0.693
1 P(tea) 0.562 loss 0.638
5 P(tea) 0.684 loss 0.573
30 P(tea) 0.75 loss 0.562`,
                  },
                ],
              },
            ],
          },
          {
            type: 'p',
            text: 'The gradient of this softmax cross-entropy with respect to each score is predicted share minus observed share. Tea starts at 0.50 and needs to reach 0.75. Its first gradient is −0.25, so subtracting half that gradient increases its score by 0.125. Loss does not reach zero because two different continuations are legitimate. Try reversing the target shares.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-training-running-llms',
      'dl-llm-16-2-sft-dpo',
      2,
      'How does a text predictor become an assistant?',
      'SFT, RLHF & DPO',
      'Turn a raw next-token predictor into a helpful assistant with instruction pairs and preference optimization.',
      {
        sectionLabel: 'Training & Running LLMs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Supervised fine-tuning (SFT) continues training on examples of desired outputs. Instruction tuning is fine-tuning that emphasises following requests.',
        leadParagraphs: [
          'Suppose the prompt is “Summarise this in five words. The train is delayed by twenty minutes.” A general text predictor could keep writing a railway notice. An instruction example pairs the request with “Train delayed by twenty minutes.” Training on many such pairs helps the model learn to perform the requested task.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Pretraining', 'Instruction examples', 'Preference learning', 'Evaluation'],
            details: [
              'Learns broad language patterns from next-token prediction over massive text.',
              'SFT pairs clear prompts with desired assistant-style responses.',
              'RLHF (reward model) or DPO (direct pair objective) favours preferred answers.',
              'Independent accuracy and factual checks guard against confident writing bias.',
            ],
          },
          { type: 'h2', text: 'How preference feedback differs', id: 'llm16-2-pref' },
          {
            type: 'p',
            text: 'Two candidate answers say “Train delayed by twenty minutes” and “The train is cancelled”. A reviewer chooses the first because it follows the instruction and preserves the fact. A preference pair records the prompt, preferred answer and rejected answer.',
          },
          {
            type: 'p',
            text: 'In a common reinforcement learning from human feedback (RLHF) pipeline, a reward model learns to score answers using those comparisons. The language model is then optimised to earn higher rewards while limiting drift from a reference model. A reward model can favour confident writing even when facts are wrong, so independent checks still matter.',
          },
          {
            type: 'p',
            text: 'Direct Preference Optimization (DPO) uses chosen and rejected responses directly in a training objective. It encourages a relative preference for the chosen answer compared with a reference model, without a separate reward-model training step in the standard recipe. RLHF and DPO are alternative approaches here. A team need not run both.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-training-running-llms',
      'dl-llm-16-3-decoding',
      3,
      'Why does the same prompt generate different answers?',
      'Decoding & Sampling',
      'Explore temperature, Top-K, Top-P, and greedy decoding interactively with frozen weights.',
      {
        sectionLabel: 'Training & Running LLMs',
        difficulty: 'Beginner–Intermediate',
        readTime: '3 min read',
        definition:
          'Decoding is the rule for choosing a token from model scores. Changing decoding changes how we sample from an existing model while keeping its learned weights fixed.',
        leadParagraphs: [
          'Imagine the model scores four endings to “I would like some …”. At temperature 1 the probabilities are tea 50%, coffee 30%, water 15% and juice 5%. Greedy decoding always chooses tea for these scores.',
        ],
        widget: 'llm-decoding-demo',
        richBlocks: [
          {
            type: 'p',
            text: 'Top-K with K = 2 keeps the two most likely choices. Their combined probability is 80%. After rescaling, tea receives 50/80 = 62.5% and coffee 37.5%. Top-P with P = 0.90 keeps the smallest leading set whose cumulative probability reaches at least 90%. Tea and coffee reach 80%, so water joins them and the total reaches 95%.',
          },
          {
            type: 'p',
            text: 'Temperature divides logits by a positive number before softmax. A smaller number makes the favourite more dominant. Changing temperature does not add knowledge. If a question requires a current train time, retrieve a current schedule. If exact output structure matters, check the generated fields before using them.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-training-running-llms',
      'dl-llm-16-4-context-kv',
      4,
      'Why can long chats become slow?',
      'Context Window & KV Cache',
      'Budget shared token windows carefully and understand what KV caching speeds up (and what it costs in memory).',
      {
        sectionLabel: 'Training & Running LLMs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'The context window is the amount of token information a model can process in one request. A KV cache stores earlier attention keys and values for reuse during generation.',
        leadParagraphs: [
          'Suppose a model has a shared 4,096-token limit. Instructions use 400, history uses 1,200 and source passages use 1,800. That leaves 696 tokens for the question and output combined. A 96-token question leaves 600 for the answer, ignoring any extra formatting tokens.',
        ],
        richBlocks: [
          {
            type: 'p',
            text: 'When processing the prompt, each layer calculates keys and values for its tokens. As a new token is generated, its query can use the cached keys and values from earlier positions. This saves recomputation but consumes memory. The new query still has to attend to the relevant earlier positions.',
          },
          {
            type: 'p',
            text: 'A KV cache is temporary computational state. It does not update the model’s weights or create permanent personal memory. An application can store a conversation separately and send selected parts back in later requests.',
          },
        ],
      }
    ),
    makeNlpLesson(
      'dl-training-running-llms',
      'dl-llm-16-5-7b-moe-review',
      5,
      'What does a 7B model mean?',
      '7B Memory, MoE & Review',
      'Estimate FP16 vs 4-bit weights, contrast total vs active MoE parameters, build a tiny LM, and test the Final Interview.',
      {
        sectionLabel: 'Training & Running LLMs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A parameter is a learned number. A 7B model has roughly seven billion parameters. Storing each at 16 bits requires about 14 decimal GB just for those numbers.',
        leadParagraphs: [
          'At 4 bits the raw calculation is 7 billion × 4 ÷ 8 = 3.5 GB. On an 8 GB laptop this estimate alone cannot guarantee a fit. The operating system, runtime, quantisation information, temporary buffers and KV cache also use memory. Start with a smaller model and a short prompt, then measure.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Mixture of Experts (MoE)', id: 'llm16-5-moe' },
          {
            type: 'p',
            text: 'Imagine a layer containing eight alternative feed-forward networks called experts. A learned router scores the experts for each token and selects two. Their outputs are combined. The next token may use a different pair. The experts are learned numerical functions. They do not necessarily correspond to named subjects.',
          },
          {
            type: 'p',
            text: 'If each expert holds 100 million parameters, this layer stores 800 million expert parameters while using 200 million per token in this example. Shared attention and routing parameters come on top. This is why total parameter count, active computation and memory requirements tell different stories.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'llm16-5-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — How does pretraining differ from SFT?',
            blocks: [
              {
                type: 'p',
                text: 'In causal pretraining, ordinary sequences supply next-token targets. SFT uses curated input and response pairs to teach desired behaviour. Both can use the same token prediction loss while training on different examples.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — Why might Top-P keep more tokens than Top-K?',
            blocks: [
              {
                type: 'p',
                text: 'Top-K fixes the candidate count. Top-P fixes a cumulative probability threshold. When probability is spread across many choices, reaching that threshold requires more tokens.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — How would you reduce memory use during inference?',
            blocks: [
              {
                type: 'p',
                text: 'Measure weights and cache separately. If weights dominate, try a smaller or quantised model. If cache dominates, shorten the context or reduce simultaneous requests. Measure quality and speed again.',
              },
            ],
          },
          { type: 'h2', text: 'Project brief · Train a tiny language model', id: 'llm16-project' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Extend the two-choice lab to one row of scores per previous word. Use a dozen sentences you wrote and reserve several different sentences before fitting. Add an end token to each example.',
              'Update the row for each observed pair. Track average loss on training and held-out pairs with a consistent vocabulary. Define an unknown token for unseen words. Sample until the end token or a 20-word limit.',
              'Compare low and high temperature on the same opening phrase. Show a repeated phrase and explain why a one-word history loses context. Your next experiment is replacing the score table with the transformer from the previous module.',
            ],
          },
          { type: 'h2', text: 'Final interview · How do the four chapters fit together?', id: 'llm-final-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Explain how a model completes “The movie was not …”. Mention one limitation of counting, how attention uses the context, what training changes and what decoding controls.',
            blocks: [
              {
                type: 'p',
                text: 'I would keep the negation during tokenization. A count model looking only at “not” loses the movie context. A transformer can use attention to combine earlier words with the current position. Training adjusts the weights that produce the next-token scores. During inference, the model uses those weights and a decoding rule to select a continuation. Changing temperature affects the selection without retraining.',
              },
            ],
          },
        ],
      }
    ),
  ],
};

export const dlNlpToLlmsModules: Module[] = [
  nlpModule,
  seqModelsModule,
  transformerWalkthroughModule,
  trainingRunningModule,
];
