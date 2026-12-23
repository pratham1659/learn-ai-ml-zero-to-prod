import type { Module } from '../../../types/course';

export const ML_INTUITION_MODULE: Module = {
  id: "ml-prediction-intuition",
  order: 3,
  title: "Prediction & Training Walkthrough",
  shortTitle: "Training Intuition",
  description: "Step-by-step intuition for linear prediction models, turning inputs into numbers, why column order matters, and how training reduces squared error over multiple examples.",
  tone: "sky",
  lessons: [
    {
      id: "ml-reading-time-estimator",
      moduleId: "ml-prediction-intuition",
      order: 1,
      title: "What is a prediction model?",
      shortTitle: "Prediction Models",
      duration: "4 min read",
      tagline: "Reading time estimation, turning real-world objects into numbers, and the swapped-columns trap.",
      analogy: { title: "Training Intuition", body: "Reading time estimation, turning real-world objects into numbers, and the swapped-columns trap." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for Prediction Models", options: ['Read complete'], correctIndex: 0, explanation: "Reading time estimation, turning real-world objects into numbers, and the swapped-columns trap." },
      blogDoc: {
        sectionLabel: "Training Intuition",
        difficulty: "Beginner",
        readTime: "5 min read",
        leadParagraphs: [
          "A prediction model takes known details about something (called features) and runs a mathematical rule to estimate an unknown answer (called the target) — like guessing how long a chapter will take to read or estimating a flat’s monthly rent.",
          "Think of it like a simple recipe with two knobs: a weight (how much each input matters) and a bias (your starting baseline even when the input is zero). Multiply each input by its weight, add them together, and add the bias.",
          "Even massive neural networks and LLMs grow out of this exact same building block — features, weights, and biases — just repeated across millions or billions of numbers.",
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "5 pages",
      "Multiply by 2",
      "Add 3",
      "13 minutes"
    ],
    "details": [
      "Feature (x = 5): the measurable input we already know before reading starts.",
      "Weight (w = 2): each extra page adds 2 minutes to the estimate.",
      "Bias (b = 3): starting baseline time to open the book and settle in.",
      "Prediction (ŷ = 13): the model’s final estimated reading time in minutes."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Reading time"
  },
  {
    "type": "p",
    "text": "Prompt — How long will 5 pages take at 2 minutes per page, plus 3 minutes to settle in?"
  },
  {
    "type": "p",
    "text": "Output — 5 × 2 + 3 = 13 minutes. Each extra page adds two minutes."
  },
  {
    "type": "bars",
    "title": "Reading time in minutes",
    "items": [
      {
        "label": "1 page · 5",
        "pct": 38.5
      },
      {
        "label": "3 pages · 9",
        "pct": 69.2
      },
      {
        "label": "5 pages · 13",
        "pct": 100.0
      }
    ],
    "caption": "Start with 3 minutes. Each extra page adds 2 minutes."
  },
  {
    "type": "h2",
    "text": "2.2 How do we turn a flat into numbers?",
    "id": "p2-s2"
  },
  {
    "type": "p",
    "text": "Imagine building a rent estimator. A person describes a flat as “two bedrooms, ten kilometres from work”. A model needs a consistent way to represent those details. Choose the fixed column order [bedrooms, distance in km]."
  },
  {
    "type": "list",
    "variant": "cards",
    "items": [
      "Scalar (single number) — One value on its own, such as 2 bedrooms.",
      "Vector (ordered list) — One flat represented as [2, 10] or [3, 5] in fixed order.",
      "Matrix (table of rows) — Stacking both flats as rows gives a 2 × 2 matrix (2 examples, 2 features)."
    ]
  },
  {
    "type": "table",
    "headers": [
      "Flat",
      "Vector [bedrooms, km]",
      "Formula (₹10k + ₹5k/bed − ₹200/km)",
      "Predicted rent"
    ],
    "rows": [
      [
        "Flat A",
        "[2, 10]",
        "₹10,000 + ₹10,000 − ₹2,000",
        "₹18,000"
      ],
      [
        "Flat B",
        "[3, 5]",
        "₹10,000 + ₹15,000 − ₹1,000",
        "₹24,000"
      ],
      [
        "Flat A (swapped!)",
        "[10, 2]",
        "₹10,000 + ₹50,000 − ₹400",
        "₹59,600"
      ]
    ]
  },
  {
    "type": "h3",
    "text": "2.3 What happens if we swap the columns?"
  },
  {
    "type": "p",
    "text": "Warning — Passing [10, 2] instead of [2, 10] makes the model think Flat A has ten bedrooms and predicts ₹59,600. The arithmetic is completely correct, but the meaning is wrong. Always store feature names, units, and column order alongside your model."
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p2-s3"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "Reading time → 10 pages × 2 minutes per page + 3 minutes to settle in = 23 minutes.",
      "Two features → 10 pages and 2 diagrams with weights 2 and 3 give 20 + 6 = 26 minutes before bias.",
      "Units → Changing pages to hundreds of pages requires changing the weight too."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p2-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "What is a feature?",
    "blocks": [
      {
        "type": "p",
        "text": "A feature is one piece of input information. Page count is a feature. The time we want to predict is the target."
      }
    ]
  },
  {
    "type": "details",
    "summary": "How do weights and bias differ?",
    "blocks": [
      {
        "type": "p",
        "text": "A weight multiplies an input. A bias adds a starting amount even when the input is zero. Here the weight is 2 and the bias is 3."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Predict the time for 8 pages and 4 diagrams. Then change the diagram weight to 1.",
    "blocks": [
      {
        "type": "p",
        "text": "With bias 3, the first estimate is 16 + 12 + 3 = 31 minutes. The second is 16 + 4 + 3 = 23. The weights here are hand-picked."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p2-s5"
  },
  {
    "type": "details",
    "summary": "Quick check: If 50 examples each have 6 features, what is the matrix shape? (50 × 6, 6 × 50, or 50 × 50)",
    "blocks": [
      {
        "type": "p",
        "text": "50 × 6 — rows represent individual examples (50 flats/books) and columns represent features (6 measurements per example). Swapping to 6 × 50 transposes the table, and 50 × 50 would expect 50 features."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p2-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "A feature is one measurable input. A vector is an ordered list of numbers. A matrix is a table of numbers. A tensor generalises this idea to more axes. Three books with two features each give a 3 × 2 matrix."
      },
      {
        "type": "p",
        "text": "A weight controls how strongly a feature contributes. Multiply each feature by its weight and add the products. That is a dot product. Add a constant called a bias to get a simple model’s score."
      },
      {
        "type": "p",
        "text": "Python lists and functions are enough here. Next, practise NumPy arrays, matrix multiplication and reading JSON. Always write what each axis means before working with a new dataset."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "def estimate(features, weights, bias):\n    assert len(features) == len(weights)\n    return sum(x*w for x,w in zip(features, weights)) + bias\n\nbooks = [[10,2], [5,1], [20,0]]\nfor book in books:\n    print(estimate(book, [2,3], 3), \"minutes\")"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "29 minutes\n16 minutes\n43 minutes"
          }
        ]
      },
      {
        "type": "details",
        "summary": "Quick recap — Predict the time for 8 pages and 4 diagrams. Then change the diagram weight to 1.",
        "blocks": [
          {
            "type": "p",
            "text": "With bias 3, the first estimate is 16 + 12 + 3 = 31 minutes. The second is 16 + 4 + 3 = 23. The weights here are hand-picked."
          }
        ]
      }
    ]
  }
],
      },
    },    {
      id: "ml-training-from-mistakes",
      moduleId: "ml-prediction-intuition",
      order: 2,
      title: "What is training?",
      shortTitle: "How Training Works",
      duration: "4 min read",
      tagline: "Learning from a mistake, updating weights to shrink squared error, and why multiple examples matter.",
      analogy: { title: "Training Intuition", body: "Learning from a mistake, updating weights to shrink squared error, and why multiple examples matter." },
      keyTakeaways: [],
      nodes: [],
      edges: [],
      steps: [],
      code: { filename: 'example.py', snippet: '' },
      quiz: { question: "Review check for How Training Works", options: ['Read complete'], correctIndex: 0, explanation: "Learning from a mistake, updating weights to shrink squared error, and why multiple examples matter." },
      blogDoc: {
        sectionLabel: "Training Intuition",
        difficulty: "Beginner",
        readTime: "5 min read",
        leadParagraphs: [
          "Training means showing a model examples with known answers and gradually adjusting its internal numbers (weights) so its mistakes shrink over time.",
          "Think of it like adjusting your aim after missing a basketball hoop or dialing in a thermostat. You make a guess, see how far off you were, nudge the setting in the right direction, and try again — instead of guessing completely at random.",
          "Every modern AI model — from a tiny linear predictor to a massive LLM — learns through the exact same four-step feedback loop shown below.",
        ],
        richBlocks: [
  {
    "type": "flow",
    "steps": [
      "Guess",
      "Measure error",
      "Adjust",
      "Repeat"
    ],
    "details": [
      "Forward pass: use the current weight (e.g. 1 min/page) to compute a prediction (2 × 1 = 2 minutes).",
      "Loss calculation: compare prediction vs actual answer (2 − 6 = −4; squared error = 16).",
      "Gradient update: use the slope (−16) and learning rate (0.1) to nudge the weight toward 2.6.",
      "Keep looping until predictions stay close to reality across many unseen examples."
    ]
  },
  {
    "type": "h3",
    "text": "Example 1 — Learning from a mistake"
  },
  {
    "type": "p",
    "text": "Prompt — You guess a two-page story takes 2 minutes. The actual time is 6 minutes."
  },
  {
    "type": "p",
    "text": "Output — You are 4 minutes short. Increase the estimated minutes per page and try again. The gap tells you how far off you were."
  },
  {
    "type": "bars",
    "title": "Squared error during training",
    "items": [
      {
        "label": "Before training · 16",
        "pct": 100.0
      },
      {
        "label": "After one update · 0.64",
        "pct": 4.0
      },
      {
        "label": "After two updates · 0.0256",
        "pct": 0.2
      }
    ],
    "caption": "Smaller is better. The bars shrink as the estimate approaches 3 minutes per page."
  },
  {
    "type": "h2",
    "text": "3.2 How does a model correct a bad guess?",
    "id": "p3-s2"
  },
  {
    "type": "p",
    "text": "A student reads two pages in six minutes. We want the model to learn one number: minutes per page. Start with a guess of 1.0 minute per page. Each update computes the slope (gradient) of the error so the model knows which direction and how far to move."
  },
  {
    "type": "table",
    "headers": [
      "Step",
      "Weight (w)",
      "Prediction (2 × w)",
      "Error (pred − 6)",
      "Squared loss (err²)"
    ],
    "rows": [
      [
        "0 (start)",
        "1.0000",
        "2.00 min",
        "−4.00",
        "16.0000"
      ],
      [
        "1",
        "2.6000",
        "5.20 min",
        "−0.80",
        "0.6400"
      ],
      [
        "2",
        "2.9200",
        "5.84 min",
        "−0.16",
        "0.0256"
      ],
      [
        "3",
        "2.9840",
        "5.97 min",
        "−0.032",
        "0.0010"
      ]
    ]
  },
  {
    "type": "p",
    "text": "Note — Why square the error? Squaring turns both overestimates (+4) and underestimates (−4) into positive penalties (16) so opposite mistakes cannot cancel out. The gradient formula 2x(wx − y) gives −16 at w = 1, and subtracting 0.1 × (−16) moves w smoothly to 2.6."
  },
  {
    "type": "h3",
    "text": "3.3 Why do we need more than one example?"
  },
  {
    "type": "p",
    "text": "The new prediction is 5.2 minutes and the loss dropped to 0.64 — great progress on one passage! Yet a dense technical doc reads much slower than a short story. Training needs diverse examples and separate data splits to verify the pattern truly generalizes."
  },
  {
    "type": "list",
    "variant": "cards",
    "items": [
      "Training set — Examples used directly to adjust the model’s weights.",
      "Validation set — Held-out examples used to tune settings like the learning rate.",
      "Test set — Untouched final examples used once to measure true real-world performance."
    ]
  },
  {
    "type": "h2",
    "text": "Three more examples",
    "id": "p3-s3"
  },
  {
    "type": "list",
    "variant": "cards",
    "ordered": false,
    "items": [
      "One example → A 2-page passage took 6 minutes. Guess 1 minute per page. Prediction = 2, error = −4, squared loss = 16.",
      "One update → For loss (wx − y)² the gradient is 2x(wx − y) = −16. With rate 0.1 the new weight is 1 − 0.1 × (−16) = 2.6.",
      "Generalisation → A model can memorise training passages. Use validation data to choose settings and untouched test data for a final estimate."
    ]
  },
  {
    "type": "h2",
    "text": "Interview Q&A",
    "id": "p3-s4"
  },
  {
    "type": "p",
    "text": "Answer aloud, then open each question to compare."
  },
  {
    "type": "details",
    "summary": "What is a neural network?",
    "blocks": [
      {
        "type": "p",
        "text": "It is a set of connected calculations arranged in layers. Each layer transforms the numbers it receives. Training adjusts how strongly those numbers influence each other."
      }
    ]
  },
  {
    "type": "details",
    "summary": "What is overfitting?",
    "blocks": [
      {
        "type": "p",
        "text": "A model learns details peculiar to its practice examples. It performs well on those examples but struggles with new ones. Compare performance on familiar and unseen data."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Practical question · Try rate = 0.3. Does a larger step always save time?",
    "blocks": [
      {
        "type": "p",
        "text": "The weight jumps from 1 to 5.8. At 5.8 the error is 5.6, so the weight becomes −0.92. Loss grows. A smaller rate works here."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Quick check",
    "id": "p3-s5"
  },
  {
    "type": "details",
    "summary": "Quick check: What gets saved inside a trained model? (Training labels, learned weights, or current activations)",
    "blocks": [
      {
        "type": "p",
        "text": "The learned weights. Training labels are only used during training to measure mistakes, and activations are temporary numbers recomputed fresh for each new input during inference."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Go deeper",
    "id": "p3-s6"
  },
  {
    "type": "details",
    "summary": "How it works, step by step",
    "blocks": [
      {
        "type": "p",
        "text": "Training uses examples to adjust weights. Inference uses the learned weights to make predictions. A loss function measures the mistake. Squaring an error makes both overestimates and underestimates count."
      },
      {
        "type": "p",
        "text": "A gradient tells us how loss changes when a weight moves slightly. Gradient descent subtracts a small multiple of the gradient. That multiple is the learning rate. Backpropagation computes gradients through connected layers."
      },
      {
        "type": "p",
        "text": "A neuron combines inputs using weights and a bias. A nonlinear activation such as ReLU, max(0, x), lets stacked layers learn bends in a relationship. In PyTorch, practise tensors, a linear layer, loss.backward() and an optimiser step."
      }
    ]
  },
  {
    "type": "details",
    "summary": "Python lab with output",
    "blocks": [
      {
        "type": "code",
        "code": "x, y, w, rate = 2, 6, 1.0, 0.1\nfor step in range(6):\n    error = w*x - y\n    print(step, \"weight\", round(w,4), \"loss\", round(error**2,6))\n    w -= rate * 2*x*error\nprint(\"Prediction for 4 pages\", round(w*4,2))"
      },
      {
        "type": "details",
        "summary": "Show output",
        "blocks": [
          {
            "type": "code",
            "code": "0 weight 1.0 loss 16.0\n1 weight 2.6 loss 0.64\n2 weight 2.92 loss 0.0256\n3 weight 2.984 loss 0.001024\n4 weight 2.9968 loss 4.1e-05\n5 weight 2.9994 loss 2e-06\nPrediction for 4 pages 12.0"
          }
        ]
      },
      {
        "type": "details",
        "summary": "Quick recap — Try rate = 0.3. Does a larger step always save time?",
        "blocks": [
          {
            "type": "p",
            "text": "The weight jumps from 1 to 5.8. At 5.8 the error is 5.6, so the weight becomes −0.92. Loss grows. A smaller rate works here."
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
