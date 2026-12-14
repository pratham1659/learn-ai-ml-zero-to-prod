<div align="center">

# 🐍 Python, Data Science, Machine Learning & Generative AI

> A comprehensive, self-paced learning curriculum covering **Python Programming**, **Data Structures & Algorithms (DSA)**, **Applied Statistics & Data Science**, **Production Machine Learning & EDA Projects**, and **Modern Generative AI & NLP** from first principles.

[![Python](https://img.shields.io/badge/Python-3.11%2B-blue?logo=python&logoColor=white)](https://www.python.org/)
[![Jupyter](https://img.shields.io/badge/Jupyter-Notebooks-orange?logo=jupyter&logoColor=white)](https://jupyter.org/)
[![NumPy](https://img.shields.io/badge/NumPy-Vectorized-013243?logo=numpy&logoColor=white)](https://numpy.org/)
[![Pandas](https://img.shields.io/badge/Pandas-DataFrames-150458?logo=pandas&logoColor=white)](https://pandas.pydata.org/)
[![Scikit-Learn](https://img.shields.io/badge/scikit--learn-Machine%20Learning-F7931E?logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)
[![Status](https://img.shields.io/badge/Status-Active%20%26%20Growing-brightgreen)]()

</div>

---

## 📑 Table of Contents

- [📖 Overview](#-overview)
- [📂 Repository Architecture](#-repository-architecture)
  - [Track 1: Python & DSA Foundations (`01_PythonTutorial`)](#track-1-python--dsa-foundations-01_pythontutorial)
  - [Track 2: Data Science, Statistics & Visualization (`02_DataScience`)](#track-2-data-science-statistics--visualization-02_datascience)
  - [Track 3: Machine Learning & End-to-End Projects (`03_MachineLearning`)](#track-3-machine-learning--end-to-end-projects-03_machinelearning)
  - [Track 4: Deep Learning (`04_DeepLearning`)](#track-4-deep-learning-04_deeplearning)
  - [Track 5: Generative AI, NLP & Large Language Models (`05_GenerativeAI`)](#track-5-generative-ai-nlp--large-language-models-05_generativeai)
  - [Track 6: Agentic AI, LangChain & LangGraph (`06_AgenticAI`)](#track-6-agentic-ai-langchain--langgraph-06_agenticai)
- [🔥 Featured Real-World ML Projects](#-featured-real-world-ml-projects)
- [🚀 Quickstart & Environment Setup](#-quickstart--environment-setup)
- [🛠️ Tech Stack & Ecosystem](#️-tech-stack--ecosystem)
- [📈 Learning Roadmap](#-learning-roadmap)
- [👤 Author & Connect](#-author--connect)

---

## 📖 Overview

This repository is an all-in-one educational repository and engineering portfolio designed to build full-stack competence across modern computational intelligence:
1. **Core Language & Algorithmic Foundations**: Writing idiomatic, memory-efficient Python and understanding Big-O complexity.
2. **Applied Math & Data Science**: Exploring descriptive/inferential statistics, probability distributions, matrix operations in NumPy, and tabular manipulation in Pandas.
3. **Data Storytelling**: Producing publication-quality statistical visualizations using Matplotlib, Seaborn, and interactive Plotly dashboards.
4. **End-to-End Machine Learning**: Conducting principled Exploratory Data Analysis (EDA), domain imputation, encoding, feature scaling, hypothesis testing, and model preparation.
5. **Generative AI & LLMs**: Text vectorization, Word2Vec embeddings, Self-Attention mechanisms, Transformers, and LLM architectures.

---

## 📂 Repository Architecture

```
DSA-In-Python-GenAI/
├── 01_PythonTutorial/          # Python fundamentals, DSA patterns, OOP & Advanced Python
│   ├── 01_BasicPython/         # Syntax, types, operators, loops, functions, data structures
│   ├── 02_DsaPython/           # Patterns, sorting algorithms, algorithmic logic
│   └── 03_AdvancePython/       # OOP (1-3), Exception Handling, File I/O, Multithreading
├── 02_DataScience/             # Mathematical & statistical tools for data analysis
│   ├── 01_Statistics/          # Descriptive & inferential statistics, probability theory
│   ├── 02_NumpyPython/         # NumPy vectorization, broadcasting, loss functions, practice tasks
│   ├── 03_DataVisualization/   # Matplotlib, Seaborn distributions/categorical, Plotly, IPL Capstone
│   └── 04_PandasPython/        # Series, DataFrames, filtering, aggregation, practice tasks
├── 03_MachineLearning/         # Theoretical guides, EDA workflows & full projects
│   ├── 01_intro.md             # Theoretical ML foundations, paradigms & lifecycle
│   ├── 02_EDA.md               # 6-step framework for Exploratory Data Analysis
│   └── project/                # End-to-end regression & classification projects
├── 04_DeepLearning/            # Neural networks, computer vision, deep learning (in-progress)
├── 05_GenerativeAI/            # Research papers, NLP, RAG, Runnables, Tools & GenAI apps
│   ├── 01_Generative_Intro/    # Research papers (LSTM, GRU, Attention), LLMs, Transformers & PDFs
│   ├── 02_Data_Preprocessing/  # Text cleaning, normalization, tokenization, IMDB datasets
│   ├── 03_Data_Representation/ # BoW, TF-IDF, Word2Vec, GloVe, Text classification
│   ├── 04_Rag_Implementation/  # Loaders, Embeddings, Vector Stores (Chroma/FAISS/Annoy), Retrievers & RAG Apps
│   ├── 05_Runnables_Tools_Agents/ # LCEL Runnables, @tool & Tavily search, Human-in-the-Loop City Agent
│   └── projects/               # 01_chatmodels, 02_metadata_extractor, weather_agent, LangGraph
└── 06_AgenticAI/               # Agentic AI, LangChain, LCEL, RAG, LangGraph & LangSmith
    ├── 01_Agentic_Intro/       # Intro to Agentic AI & Pydantic-validated agents
    └── 02_LangChain/           # 00–14 notebooks: Prompts, RAG, LCEL, LangServe, LangGraph, Viva Q&A
```

---

### Track 1: Python & DSA Foundations (`01_PythonTutorial`)

Master core programming, memory models, object-oriented software engineering, and algorithmic patterns.

#### 1. Basic Python (`01_BasicPython/`)
| # | Notebook / File | Key Concepts Covered |
|---|-----------------|----------------------|
| 01 | [`01_IntroPython.ipynb`](./01_PythonTutorial/01_BasicPython/01_IntroPython.ipynb) | Python runtime, packages installation, Jupyter environment setup |
| 02 | [`02_Variables.ipynb`](./01_PythonTutorial/01_BasicPython/02_Variables.ipynb) | Dynamic typing, memory references, type casting (`int`, `float`, `str`, `bool`) |
| 03 | [`03_Operators.ipynb`](./01_PythonTutorial/01_BasicPython/03_Operators.ipynb) | Arithmetic, comparison, logical, assignment, identity & bitwise operators |
| 04 | [`04_Condition.ipynb`](./01_PythonTutorial/01_BasicPython/04_Condition.ipynb) | Control flow with `if`, `elif`, `else`, ternary expressions |
| 05 | [`05_String.ipynb`](./01_PythonTutorial/01_BasicPython/05_String.ipynb) | String indexing, slicing, immutability, format strings (`f-strings`), built-in string methods |
| 06 | [`06_TimeAndSpace.ipynb`](./01_PythonTutorial/01_BasicPython/06_TimeAndSpace.ipynb) | Big-O notation, time complexity analysis, space complexity, asymptotic bounds |
| 07 | [`07_Loops.ipynb`](./01_PythonTutorial/01_BasicPython/07_Loops.ipynb) | `for` loops, `while` loops, loop counters, `break`, `continue`, `pass` |
| 08 | [`08_Function.ipynb`](./01_PythonTutorial/01_BasicPython/08_Function.ipynb) | Function definitions, positional/keyword arguments, `*args`, `**kwargs`, scope rules (LEGB) |
| 09 | [`09_Lambda.ipynb`](./01_PythonTutorial/01_BasicPython/09_Lambda.ipynb) | Anonymous functions, functional programming (`map()`, `filter()`, `reduce()`) |
| 10 | [`10_List.ipynb`](./01_PythonTutorial/01_BasicPython/10_List.ipynb) | Dynamic arrays, list slicing, operations, list comprehensions |
| 11 | [`11_Dictionary.ipynb`](./01_PythonTutorial/01_BasicPython/11_Dictionary.ipynb) | Hash maps, key-value mappings, collisions, dictionary comprehensions |
| 12 | [`12_Tupple.ipynb`](./01_PythonTutorial/01_BasicPython/12_Tupple.ipynb) | Immutable sequences, packing/unpacking, performance comparisons with lists |
| 13 | [`13_Set.ipynb`](./01_PythonTutorial/01_BasicPython/13_Set.ipynb) | Hash sets, uniqueness, set theory operations (union, intersection, difference, symmetric diff) |
| — | [`greeting_module.py`](./01_PythonTutorial/01_BasicPython/greeting_module.py) | Python modularization, importing functions, `__name__ == '__main__'` pattern |

#### 2. DSA & Algorithmic Patterns (`02_DsaPython/`)
| # | Notebook | Focus Area |
|---|----------|------------|
| 14 | [`14_DsaPattern_part01.ipynb`](./01_PythonTutorial/02_DsaPython/14_DsaPattern_part01.ipynb) | Nested loop geometry, star patterns, pyramid construction, visual logic building |
| 16 | [`16_SortingAlgos.ipynb`](./01_PythonTutorial/02_DsaPython/16_SortingAlgos.ipynb) | Sorting algorithms from scratch: Bubble Sort, Selection Sort, Insertion Sort |
| 18 | [`18_DsaPattern_part02.ipynb`](./01_PythonTutorial/02_DsaPython/18_DsaPattern_part02.ipynb) | Advanced pattern challenges, symmetric pyramids, number grids, space optimization |

#### 3. Advanced Python Engineering (`03_AdvancePython/`)
| # | Notebook | Professional Skills Covered |
|---|----------|-----------------------------|
| 20 | [`20_Interview_python.ipynb`](./01_PythonTutorial/03_AdvancePython/20_Interview_python.ipynb) | Common technical interview questions, tricky edge cases, language quirks |
| 21 | [`21_Oops_part1.ipynb`](./01_PythonTutorial/03_AdvancePython/21_Oops_part1.ipynb) | OOP principles: Classes, objects, `__init__`, instance vs class variables, encapsulation |
| 22 | [`22_Oops_part2.ipynb`](./01_PythonTutorial/03_AdvancePython/22_Oops_part2.ipynb) | OOP inheritance (single, multiple, multilevel), method overriding, real-world banking simulation |
| 23 | [`23_Oops_part3.ipynb`](./01_PythonTutorial/03_AdvancePython/23_Oops_part3.ipynb) | Dunder / magic methods (`__str__`, `__repr__`, `__len__`, `__add__`), operator overloading |
| 24 | [`24_ExceptionHandling.ipynb`](./01_PythonTutorial/03_AdvancePython/24_ExceptionHandling.ipynb) | Robust error handling: `try`, `except`, `else`, `finally`, custom exception classes |
| 25 | [`25_FileHandling.ipynb`](./01_PythonTutorial/03_AdvancePython/25_FileHandling.ipynb) | File streams, reading/writing text & CSVs, context managers (`with` statement) |
| 26 | [`26_Multithreading.ipynb`](./01_PythonTutorial/03_AdvancePython/26_Multithreading.ipynb) | Concurrency: Threads, race conditions, threading locks, CPU-bound vs I/O-bound tasks |

---

### Track 2: Data Science, Statistics & Visualization (`02_DataScience`)

The mathematical, analytical, and visual toolkit required to interrogate data and surface predictive signals.

#### 1. Applied Statistics & Probability (`01_Statistics/`)
- [`01_Statistics_Overview.md`](./02_DataScience/01_Statistics/01_Statistics_Overview.md): Comprehensive reference guide covering populations, samples, central tendency (mean/median/mode), spread (variance, standard deviation, IQR), and skewness.
- [`02_Statistics.ipynb`](./02_DataScience/01_Statistics/02_Statistics.ipynb): Hands-on statistical analysis with Python code, computing descriptive metrics and percentile boundaries.
- [`03_Probablity_Overview.md`](./02_DataScience/01_Statistics/03_Probablity_Overview.md): Theoretical foundation for probability: independent events, Bayes' Theorem, PDF, CDF, and discrete vs continuous distributions.
- [`04_Probablity.ipynb`](./02_DataScience/01_Statistics/04_Probablity.ipynb): Interactive probability simulations, dice rolling, coin tossing, and probability mass evaluations.

#### 2. Vectorized Computing with NumPy (`02_NumpyPython/`)
- [`01_Introduction_numpy.ipynb`](./02_DataScience/02_NumpyPython/01_Introduction_numpy.ipynb): N-dimensional array creation, memory layouts, slicing, shape manipulation.
- [`02_numpy_advanced.ipynb`](./02_DataScience/02_NumpyPython/02_numpy_advanced.ipynb): Vectorization speedups, broadcasting rules, matrix math, implementing Machine Learning loss functions (Mean Squared Error, Binary Cross-Entropy, Categorical Cross-Entropy) from scratch.
- [`03_numpy_tricks.ipynb`](./02_DataScience/02_NumpyPython/03_numpy_tricks.ipynb): Professional cheat-sheet of advanced functions: `np.where`, `np.select`, `np.clip`, `np.argmax`, sorting, meshgrids.
- `Task_01_NumPy_intro.ipynb` $\rightarrow$ `task_03_NumPy_Tricks.ipynb`: Hands-on standalone problem sets.

#### 3. Data Visualization & Analytics (`03_DataVisualization/`)
- [`01_Overview.md`](./02_DataScience/03_DataVisualization/01_Overview.md): Principles of visual data encoding, chart type selection, avoiding misleading graphics.
- [`02_Matplotlib.ipynb`](./02_DataScience/03_DataVisualization/02_Matplotlib.ipynb): Canvas configuration, subplots, line plots, custom styling, annotations.
- [`03_Distribution_Plots.ipynb`](./02_DataScience/03_DataVisualization/03_Distribution_Plots.ipynb): Histograms, Kernel Density Estimation (KDE), rug plots.
- [`04_Categorical_Plots.ipynb`](./02_DataScience/03_DataVisualization/04_Categorical_Plots.ipynb): Barplots, countplots, boxplots (IQR outlier detection), violin plots, stripplots.
- [`05_Matrixplot.ipynb`](./02_DataScience/03_DataVisualization/05_Matrixplot.ipynb): Pairwise correlation heatmaps, hierarchical cluster maps.
- [`06_Regression_Plots.ipynb`](./02_DataScience/03_DataVisualization/06_Regression_Plots.ipynb): Visualizing linear relationships, confidence intervals with `regplot` & `lmplot`.
- [`07_Plotly_and_Cufflinks.ipynb`](./02_DataScience/03_DataVisualization/07_Plotly_and_Cufflinks.ipynb): Dynamic, interactive charts, 3D scatter surfaces, interactive HTML exports.
- [`IPL_Capstone_Project.ipynb`](./02_DataScience/03_DataVisualization/IPL_Capstone_Project.ipynb): **Complete Capstone Project** analyzing Indian Premier League cricket match data (toss impact, player performance, winning margins, historical franchise trends).

#### 4. Tabular Wrangling with Pandas (`04_PandasPython/`)
- [`04_pandas_series.ipynb`](./02_DataScience/04_PandasPython/04_pandas_series.ipynb): 1D labeled series, indexing, vector operations, missing value handling.
- [`05_pandas_dataframes.ipynb`](./02_DataScience/04_PandasPython/05_pandas_dataframes.ipynb): 2D DataFrames, indexing with `.loc`/`.iloc`, boolean masking, multi-condition filtering, aggregation, data type conversions.
- `Task_04_Pandas_intro.ipynb` $\rightarrow$ `Task_06_Pandas_DataFrame_2.ipynb`: Comprehensive practice problem sets.

---

### Track 3: Machine Learning & End-to-End Projects (`03_MachineLearning`)

Theoretical foundations combined with complete, end-to-end preprocessing, feature engineering, and statistical feature selection pipelines.

- [`01_intro.md`](./03_MachineLearning/01_intro.md): Full textbook-style guide to Machine Learning:
  - Foundations: Supervised vs. Unsupervised vs. Reinforcement Learning
  - AI vs. Machine Learning vs. Deep Learning taxonomy
  - Traditional rule-based programming vs. Data-driven learning ($Y = f(X)$)
  - The complete 7-stage ML project lifecycle
- [`02_EDA.md`](./03_MachineLearning/02_EDA.md): Masterclass on Exploratory Data Analysis:
  - The 6-step systematic EDA framework (First look $\rightarrow$ Clean check $\rightarrow$ Univariate analysis $\rightarrow$ Bivariate analysis $\rightarrow$ Outlier detection $\rightarrow$ Summary)
  - Practical checklist for detecting data leakage, skewness, and collection anomalies

---

### Track 4: Deep Learning (`04_DeepLearning`)

*(Currently under active development)*
- Artificial Neural Networks (ANN) & Perceptrons
- Convolutional Neural Networks (CNN) for Computer Vision
- Recurrent Neural Networks (RNN) & LSTMs for Sequential Data
- PyTorch / TensorFlow implementation from scratch

---

### Track 5: Generative AI, NLP & Large Language Models (`05_GenerativeAI`)

From classic text preprocessing to modern Transformer architectures, foundational papers, and GenAI mini-projects.

#### 1. Foundations, Research Papers & Transformers (`01_Generative_Intro/`)
- [`01_Research_Paper.md`](./05_GenerativeAI/01_Generative_Intro/01_Research_Paper.md): Curated summaries & analogies for foundational papers (*Understanding LSTM*, *Gate-Variants of GRU*, and *Attention Is All You Need*).
- [`02_Large_Language_Models.md`](./05_GenerativeAI/01_Generative_Intro/02_Large_Language_Models.md): Comprehensive deep dive into LLM mechanics, pre-training, instruction fine-tuning (SFT), RLHF, prompt engineering, context windows.
- [`03_Transformers_In_Depth.md`](./05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md): The seminal "Attention Is All You Need" architecture explained from scratch:
  - Scaled Dot-Product Attention: $\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$
  - Multi-Head Attention mechanisms
  - Positional Encodings (sine/cosine representations)
  - Layer Normalization, Residual Connections, Feed-Forward sublayers

#### 2. NLP Preprocessing (`02_Data_Preprocessing/`)
- [`01_Introduction_to_GenAI_and_LLMs.md`](./05_GenerativeAI/02_Data_Preprocessing/01_Introduction_to_GenAI_and_LLMs.md): Foundational concepts of Generative AI, generative vs discriminative models, prompt dynamics.
- [`Text-Preprocessing.ipynb`](./05_GenerativeAI/02_Data_Preprocessing/Text-Preprocessing.ipynb): Complete text normalization pipeline on IMDB sentiment data (lowercasing, tokenization, stopwords, stemming vs. lemmatization).

#### 3. Vectorization & Word Embeddings (`03_Data_Representation/`)
- [`01_Data_Representation_and_Vectorization.md`](./05_GenerativeAI/03_Data_Representation/01_Data_Representation_and_Vectorization.md): Theoretical guide to vector spaces, sparse representations (One-Hot, Bag-of-Words, TF-IDF), n-grams.
- [`02_Text_Classification_and_Preprocessing.md`](./05_GenerativeAI/03_Data_Representation/02_Text_Classification_and_Preprocessing.md): End-to-end pipeline architecture for training ML classifiers on text.
- [`Text-Representation_Word Embeddings-1.ipynb`](./05_GenerativeAI/03_Data_Representation/Text-Representation_Word%20Embeddings-1.ipynb) & [`2.ipynb`](./05_GenerativeAI/03_Data_Representation/Text-Representation_Word%20Embeddings-2.ipynb): Dense semantic vectors (Word2Vec CBOW & Skip-Gram, cosine similarity, vector arithmetic).
- [`Text_Classification_using_ML.ipynb`](./05_GenerativeAI/03_Data_Representation/Text_Classification_using_ML.ipynb): End-to-end text classification models using TF-IDF and classical ML algorithms.

#### 4. End-to-End RAG Implementation (`04_Rag_Implementation/`)
- [`01_document_loaders/`](./05_GenerativeAI/04_Rag_Implementation/01_document_loaders/document_loaders.ipynb): Web, PDF (`PyPDFLoader`), and TXT loaders + `RecursiveCharacterTextSplitter`.
- [`02_embedding_models/`](./05_GenerativeAI/04_Rag_Implementation/02_embedding_models/embedding_models.ipynb): Free local `HuggingFaceEmbeddings` (`all-MiniLM-L6-v2`) & `FastEmbedEmbeddings` paired with `ChatGroq`.
- [`03_vector_store/`](./05_GenerativeAI/04_Rag_Implementation/03_vector_store/vector_store.ipynb): Normal DB vs. Vector DB comparison + hands-on **Chroma**, **FAISS**, and **Annoy**.
- [`04_retrievers/`](./05_GenerativeAI/04_Rag_Implementation/04_retrievers/retrievers.ipynb): Similarity vs. MMR (`fetch_k`, `lambda_mult`), `MultiQueryRetriever`, and `ArxivRetriever` on `iso27001.pdf`.
- [`05_final_projects/`](./05_GenerativeAI/04_Rag_Implementation/05_final_projects): Full RAG apps (`create_database.py`, CLI `main.py`, and Streamlit `RAG_UI.py` with SHA-256 duplicate-book detection).

#### 5. Runnables, Tools & Agents (`05_Runnables_Tools_Agents/`)
- [`01_runnables/`](./05_GenerativeAI/05_Runnables_Tools_Agents/01_runnables/runnables.ipynb): Sequential (`|`), `RunnableParallel`, `RunnableLambda`, and `RunnablePassthrough` with `ChatGroq`.
- [`02_tools/`](./05_GenerativeAI/05_Runnables_Tools_Agents/02_tools/tools_and_calling.ipynb): Custom `@tool`, `bind_tools` + `tool_calls`, and `TavilySearchResults` news summarizer.
- [`03_agents/`](./05_GenerativeAI/05_Runnables_Tools_Agents/03_agents/city_agent.py): Interactive Weather + Tavily News agent with `@wrap_tool_call` human approval.

#### 6. GenAI Mini-Projects (`projects/`)
- [`01_chatmodels/`](./05_GenerativeAI/projects/01_chatmodels/chat_models.ipynb): `ChatGroq`, `HuggingFaceEndpoint`, local `HuggingFacePipeline`, short-term memory notes, and Streamlit `chatbot_ui.py`.
- [`02_metadata_extractor/`](./05_GenerativeAI/projects/02_metadata_extractor/metadata_extractor.py): Streamlit structured movie metadata extractor (`PydanticOutputParser` + `ChatGroq`).
- [`weather_agent/`](./05_GenerativeAI/projects/weather_agent): Tool-calling weather agent app (`app.py`, `main.py`).

---

### Track 6: Agentic AI, LangChain & LangGraph (`06_AgenticAI`)

Building production LLM pipelines, RAG systems, tool-calling agents, and observable workflows.

#### 1. Agentic AI Foundations (`01_Agentic_Intro/`)
- [`01_intro.ipynb`](./06_AgenticAI/01_Agentic_Intro/01_intro.ipynb) & [`02_pydanticAgent.ipynb`](./06_AgenticAI/01_Agentic_Intro/02_pydanticAgent.ipynb): Core agent concepts and Pydantic-typed agent patterns.

#### 2. LangChain, RAG & LangGraph (`02_LangChain/`)
- `00_LangChain.ipynb` – `06_conversation_memory.ipynb`: LLMs & chat models (`ChatGroq`), prompt templates, document loaders, RAG components, full RAG pipelines, and conversation memory.
- `07_lcel_basics.ipynb` – `11_langserve.ipynb`: LangChain Expression Language (LCEL), runnables, ecosystem tools (Tavily), and LangServe API deployment (`11_langserve.py`).
- [`12_langgraph_agents.ipynb`](./06_AgenticAI/02_LangChain/12_langgraph_agents.ipynb) & [`13_langsmith_observability.ipynb`](./06_AgenticAI/02_LangChain/13_langsmith_observability.ipynb): Stateful tool-calling agents with LangGraph and tracing with LangSmith.
- [`14_langchain_project.ipynb`](./06_AgenticAI/02_LangChain/14_langchain_project.ipynb): End-to-end PDF Viva Question & Answer Generator using `PyPDFLoader`, `RecursiveCharacterTextSplitter`, `FastEmbedEmbeddings`, `FAISS`, `ChatGroq`, and `RetrievalQA`.

---

## 🔥 Featured Real-World ML Projects

Both projects inside [`03_MachineLearning/project/`](./03_MachineLearning/project/) feature line-by-line pedagogical explanations, clinical/domain intuitions, and complete statistical feature selection:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               MACHINE LEARNING PIPELINE                                │
│                                                                                        │
│   Raw Data   ──►    EDA & Diagnostics   ──►   Domain Imputation   ──►    Encoding     │
│   (CSV)             (Histograms/Boxplots)     (Fix Hidden Zeros)         (One-Hot)     │
│                                                                              │         │
│   Model-Ready ◄──    Feature Selection   ◄──   Feature Scaling    ◄──────────┘         │
│   (final_df)        (Pearson & Chi-Square)    (StandardScaler)                         │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### 1. 🏥 Cardiovascular Disease Prediction & Clinical Preprocessing
- **File**: [`Heart.ipynb`](./03_MachineLearning/project/Heart.ipynb)
- **Dataset**: 918 patients, 11 clinical features ([`heart.csv`](./03_MachineLearning/project/heart.csv))
- **Task Type**: **Binary Classification** (`HeartDisease`: 0 = Healthy, 1 = Heart Disease)
- **Key Techniques & Insights**:
  - **Class Balance Evaluation**: Analyzed the ~55% disease vs 45% healthy split, ensuring fair accuracy metrics without synthetic re-balancing.
  - **The "Hidden Zero" Medical Anomaly**: Discovered 172 records with `Cholesterol = 0` and 1 record with `RestingBP = 0` (physiologically impossible in living patients).
  - **Selective Mean Imputation**: Computed the true mean strictly on valid patients (`df['Cholesterol'] != 0`), replacing artificial zeros without discarding 19% of patient rows.
  - **Bivariate Clinical Discoveries**: Discovered that patients with Asymptomatic (`ASY`) chest pain constitute the majority of heart disease cases (demonstrating "silent ischemia").
  - **Violin Plots**: Evaluated age density and IQR spread side-by-side using `sns.violinplot`.
  - **One-Hot Encoding & Dummy Variable Trap**: Transformed multiclass columns (`ChestPainType`, `ST_Slope`, `RestingECG`) with `drop_first=True` to eliminate multicollinearity.
  - **Feature Standardization**: Scaled continuous vitals (`Age`, `RestingBP`, `Cholesterol`, `MaxHR`, `Oldpeak`) with `StandardScaler` ($z = \frac{x - \mu}{\sigma}$).

### 2. 💰 Medical Insurance Cost Prediction & Feature Selection
- **File**: [`insurance.ipynb`](./03_MachineLearning/project/insurance.ipynb)
- **Dataset**: 1,338 policyholders, 6 predictive attributes ([`insurance.csv`](./03_MachineLearning/project/insurance.csv))
- **Task Type**: **Continuous Regression** (`charges`: medical billing in USD)
- **Key Techniques & Insights**:
  - **Distribution Analysis**: Identified heavy right-skew in `charges` with histograms and smoothed KDE curves.
  - **Deduplication**: Audited and dropped exact duplicate records to prevent sample over-weighting.
  - **Correlation Heatmap & Deep Dive**: Calculated linear correlation coefficients ($r \in [-1, 1]$), uncovering smoking as the primary driver of high bills ($r \approx +0.79$).
  - **Feature Engineering**: Discretized raw BMI into WHO clinical categories (Underweight, Normal, Overweight, Obesity) via `pd.cut`, capturing non-linear threshold risk.
  - **Feature Scaling**: Normalized `age`, `bmi`, and `children` to zero-mean and unit-variance.
  - **Dual Statistical Feature Selection**:
    - **Pearson Correlation**: Evaluated linear association against continuous charges.
    - **Chi-Square ($\chi^2$) Test of Independence**: Discretized `charges` into 4 equal quartiles (`pd.qcut(q=4)`) to create contingency tables for categorical dummy features. Tested null hypothesis ($H_0$) against significance threshold $\alpha = 0.05$, retaining statistically significant drivers (`is_smoker`, `region_southeast`, `bmi_category_Obesity`) while discarding noise.

---

## 🚀 Quickstart & Environment Setup

Follow these steps to run any notebook locally on macOS, Linux, or Windows:

### 1. Clone the Repository
```bash
git clone https://github.com/pratham1659/DSA-In-Python-GenAI.git
cd DSA-In-Python-GenAI
```

### 2. Create and Activate a Virtual Environment
```bash
# Create a clean virtual environment
python3 -m venv venv

# Activate on macOS / Linux:
source venv/bin/activate

# Activate on Windows (Command Prompt):
venv\Scripts\activate.bat

# Activate on Windows (PowerShell):
venv\Scripts\Activate.ps1
```

### 3. Install Dependencies (with `pip` or `uv`)
```bash
# Option 1: With venv activated
pip install --upgrade pip
pip install -r requirements.txt

# Or install fast using uv (included inside venv):
uv --version
uv pip install -r requirements.txt

# Option 2: Without activating venv
./venv/bin/uv pip install --python ./venv/bin/python -r requirements.txt
```

### 4. Register the Environment as a Jupyter Kernel
```bash
python -m ipykernel install --user --name=venv --display-name="Python (DSA-GenAI)"
```

### 5. Launch JupyterLab or Notebook
```bash
jupyter lab
# or
jupyter notebook
```
Select the **`Python (DSA-GenAI)`** kernel in the top-right corner of any opened notebook.

---

## 🛠️ Tech Stack & Ecosystem

| Layer | Tools & Libraries |
| :--- | :--- |
| **Language** | Python 3.11+ |
| **Interactive Environments** | Jupyter Notebook, JupyterLab, VS Code |
| **Numerical Computing** | NumPy, SciPy (Hypothesis testing, Pearson, Chi-Square) |
| **Data Manipulation** | Pandas (DataFrames, Series, Categoricals, `qcut`) |
| **Static Visualization** | Matplotlib, Seaborn |
| **Interactive Visualization** | Plotly, Cufflinks |
| **Machine Learning** | Scikit-Learn (`StandardScaler`, preprocessing, models) |
| **Natural Language Processing** | NLTK (Tokenization, Lemmatization, Stopwords), Gensim |
| **Deep Learning & GenAI** | PyTorch, Hugging Face Transformers *(in progress)* |

---

## 📈 Learning Roadmap

- [x] **Python Core**: Variables, operators, control flow, functions, lambdas, comprehensions
- [x] **Data Structures**: Lists, Tuples, Dictionaries, Sets, modular programming
- [x] **Algorithmic Foundations**: Big-O analysis, sorting algorithms, pattern problem-solving
- [x] **Object-Oriented Programming**: Abstraction, encapsulation, inheritance, polymorphism, dunder methods
- [x] **Advanced Python**: Exception handling, File I/O, multithreading concurrency
- [x] **Applied Statistics**: Descriptive stats, probability theory, distributions, hypothesis testing
- [x] **NumPy & Pandas**: Vectorized computing, broadcasting, DataFrame manipulation
- [x] **Data Visualization**: Matplotlib, Seaborn, Matrix plots, Plotly, IPL Capstone project
- [x] **End-to-End ML Projects**: Medical insurance cost regression & heart disease risk classification
- [x] **NLP & Text Processing**: Tokenization, stemming, lemmatization, TF-IDF, Word2Vec
- [x] **Generative AI Concepts**: Transformer architectures, Self-Attention, Multi-Head Attention, LLMs
- [ ] **Classical ML Algorithms**: Linear/Logistic Regression, Decision Trees, Random Forests, XGBoost
- [ ] **Deep Learning Track**: Perceptrons, ANNs, CNNs for computer vision, RNNs/LSTMs
- [ ] **Modern GenAI Implementations**: Fine-tuning with LoRA/QLoRA, RAG pipelines, LangChain / LlamaIndex

---

## 👤 Author & Connect

**Pratham Kumar**  
*Computer Science & AI Enthusiast*

[![GitHub](https://img.shields.io/badge/GitHub-pratham1659-black?logo=github&style=for-the-badge)](https://github.com/pratham1659)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?logo=linkedin&style=for-the-badge)](https://linkedin.com)

---

<div align="center">

⭐ **If you find this repository helpful, consider giving it a star!** ⭐  
*Crafted with passion for continuous learning in Python, Data Science, and Artificial Intelligence.*

</div>
