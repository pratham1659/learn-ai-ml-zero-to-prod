import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'hf_lab.py', snippet: '' };

function makeHfLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'ft-huggingface-labs',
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
    code: blogDoc.code ?? blogDoc.codeExamples?.[0] ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const ftHuggingFaceLabsModule: Module = {
  id: 'ft-huggingface-labs',
  order: 5,
  title: 'Hugging Face Practical Labs',
  shortTitle: 'Hugging Face Labs',
  description:
    'Follow one movie review from a Hub model card to an offline local assistant: pipelines, tokenizers, datasets, SmolLM2 generation, offline reload, LoRA/QLoRA sizing, and a two-stage project.',
  tone: 'lavender',
  lessons: [
    makeHfLesson(
      'ft-hf-01-what-is-hf',
      1,
      'What is Hugging Face?',
      'Lab 01 · Ecosystem',
      'Navigate the Hub, Transformers, Tokenizers, Datasets, PyTorch, PEFT, Accelerate, and Spaces.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'Hugging Face is a platform and collection of open-source libraries for finding, running, evaluating and adapting machine learning models.',
        leadParagraphs: [
          'Imagine you want a program that reads movie reviews on your Mac. Earlier you counted words, learned how attention uses context, and saw how training changes weights. Now you can download weights that someone has already trained and use them in your own Python program.',
        ],
        callout: {
          kind: 'note',
          title: 'Study route · From a model card to a local assistant',
          body: 'Read 01–03 first. Run 04–06 together in Jupyter. Start a fresh kernel for 07–08. Read 09–10, then build 11. Save the optional adapter experiment until last.',
        },
        richBlocks: [
          { type: 'h3', text: 'One input, two different jobs' },
          {
            type: 'p',
            text: 'Prompt — “The first half dragged, but the ending was beautiful.”',
          },
          {
            type: 'p',
            text: 'A sentiment classifier has a fixed menu of labels. It might choose POSITIVE even though the review contains criticism. A text generator can instead write “The reviewer disliked the pacing but enjoyed the ending.” Neither answer is guaranteed. The task determines what kind of output you should expect.',
          },
          {
            type: 'tree',
            variant: 'branches',
            root: {
              title: 'Hugging Face ecosystem',
              note: 'You can use these open-source libraries locally on your Mac without creating a hosted Space.',
              highlight: true,
              children: [
                { title: 'Find or share · Hub', note: 'Models, datasets and Spaces' },
                { title: 'Run · Transformers + Tokenizers', note: 'Prepare inputs and return predictions' },
                { title: 'Measure · Datasets', note: 'Organise examples and compare outputs' },
                { title: 'Adapt · PEFT', note: 'Train a compact set of additional weights' },
              ],
            },
          },
          {
            type: 'p',
            text: 'The Hub stores repositories. Transformers provides model classes and a common way to call them. Tokenizers helps convert language into numbers. Datasets manages examples. PyTorch performs the numerical calculations. PEFT helps adapt an existing model with fewer trainable parameters. Accelerate helps organise execution across devices. A Space is a hosted demo application. You can use the libraries on your Mac without creating a Space.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf01-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Is Hugging Face itself an LLM?',
            blocks: [
              {
                type: 'p',
                text: 'No. It hosts many different models and provides tools to work with them. SmolLM2 is a model family. Transformers is a library that can load it. PyTorch executes its calculations.',
              },
            ],
          },
        ],
      }
    ),
    makeHfLesson(
      'ft-hf-02-choose-model',
      2,
      'How do I choose a model on the Hub?',
      'Lab 02 · Model Cards',
      'Read model cards, repository names, weights/tokenizer files, revisions, and licences before downloading.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'A checkpoint is a saved set of learned weights. A model card describes what a checkpoint is intended to do, how it was built and where it may fail.',
        leadParagraphs: [
          'Open the two linked model cards below. Read the task, languages, licence and limitations before downloading. Then check the files and look at the example input. A model that performs well on English movie reviews may fail on Hindi sarcasm or mixed-language messages.',
        ],
        table: {
          headers: ['Checkpoint', 'Task', 'Output'],
          rows: [
            ['distilbert/distilbert-base-uncased-finetuned-sst-2-english', 'English sentiment', 'Positive or negative'],
            ['HuggingFaceTB/SmolLM2-135M-Instruct', 'Text generation', 'New tokens'],
          ],
        },
        richBlocks: [
          { type: 'h2', text: 'How to read a model name', id: 'hf02-name' },
          {
            type: 'p',
            text: 'In HuggingFaceTB/SmolLM2-135M-Instruct, the part before the slash identifies the publisher. SmolLM2 names the family. 135M indicates roughly 135 million parameters. Instruct indicates additional training to follow instructions. Naming conventions vary, so confirm the meaning on the card.',
          },
          {
            type: 'p',
            text: 'A base model learns plausible continuations. Given “Explain photosynthesis”, it may continue with another textbook question. An instruction-tuned model has practised responding to requests. For a chatbot, start with an instruction checkpoint. For a fixed sentiment label, start with a checkpoint trained for classification.',
          },
          { type: 'h2', text: 'What do the files do?', id: 'hf02-files' },
          {
            type: 'p',
            text: 'config.json describes the architecture and settings. Weight files such as model.safetensors contain learned numbers. Tokenizer files describe the mapping from text to IDs. A chat template may be stored with the tokenizer or separately. generation_config.json, when present, provides generation defaults. README.md is usually the model card.',
          },
          {
            type: 'p',
            text: 'A repository can change. Record its exact commit ID, also called a revision, when comparing models. Otherwise, two runs using the same repository name could load different files. Check licence terms before redistributing a model.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf02-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why can two checkpoints with the same architecture behave differently?',
            blocks: [
              {
                type: 'p',
                text: 'The architecture provides the calculation. The weights reflect the training examples and objective. Two identical networks can learn different languages, output labels or response styles.',
              },
            ],
          },
        ],
        docLinks: [
          { source: 'Hugging Face', label: 'DistilBERT · SST-2', url: 'https://huggingface.co/distilbert/distilbert-base-uncased-finetuned-sst-2-english' },
          { source: 'Hugging Face', label: 'SmolLM2 · 135M Instruct', url: 'https://huggingface.co/HuggingFaceTB/SmolLM2-135M-Instruct' },
        ],
      }
    ),
    makeHfLesson(
      'ft-hf-03-local-env',
      3,
      'How do I set up a local environment on macOS?',
      'Lab 03 · Local Setup',
      'Create an isolated Python venv with torch, transformers, datasets, accelerate, peft, and a Jupyter kernel.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'A virtual environment gives one project its own Python packages. It keeps experiments separate from your other Python or Jupyter projects.',
        leadParagraphs: [
          'Use a recent Python such as 3.11 or 3.12. Run these commands in Terminal. If your executable has a versioned name, use that name in the first two Python commands. The labs start on CPU so you can study the model without configuring a GPU.',
        ],
        richBlocks: [
          {
            type: 'p',
            text: 'Open Jupyter and choose Python (HF 17). Run the verification tab. The Python path should point inside ai-phase-17/.venv. The exact version numbers depend on your installation.',
          },
          {
            type: 'p',
            text: 'MPS is PyTorch’s backend for supported Apple GPUs. False is fine for these CPU examples. On an 8 GB Mac, run one model at a time and restart the notebook kernel between the classifier and generator. The first download requires internet and disk space. The local examples use public checkpoints and make no paid inference API calls.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf03-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why does Jupyter report ModuleNotFoundError after installation?',
            blocks: [
              {
                type: 'p',
                text: 'The notebook may use a different Python interpreter. Compare sys.executable with the environment you activated. Select Python (HF 17), restart the kernel and rerun the import cell.',
              },
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'setup_macos.sh',
            label: 'Terminal Setup',
            snippet: `mkdir -p ~/ai-phase-17
cd ~/ai-phase-17
python3 --version
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install torch transformers datasets accelerate peft ipykernel
python -m ipykernel install --user --name hf17 --display-name "Python (HF 17)"
python -m pip freeze > requirements.txt`,
          },
          {
            filename: 'verify_env.py',
            label: 'Python · Jupyter',
            snippet: `import sys, torch, transformers, datasets
print(sys.executable)
print(torch.__version__, transformers.__version__, datasets.__version__)
print("Apple GPU available:", torch.backends.mps.is_available())`,
          },
        ],
      }
    ),
    makeHfLesson(
      'ft-hf-04-pipeline',
      4,
      'What happens inside a pipeline?',
      'Lab 04 · Pipelines',
      'Run DistilBERT sentiment classification with pipeline() and inspect how raw logits turn into 0.97 via softmax.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Beginner',
        readTime: '3 min read',
        definition:
          'A pipeline is a high-level interface that handles input preparation, model execution and output formatting for a task.',
        leadParagraphs: [
          'Run the cell once. The first call may spend time downloading files. Later runs can reuse cached files. The model is trained to choose between positive and negative sentiment, so it cannot directly return a mixed label.',
        ],
        widget: 'hf-logit-softmax',
        richBlocks: [
          {
            type: 'flow',
            steps: ['Review', 'Tokenizer', 'Classifier', 'Scores', 'Label'],
            details: [
              'Takes raw text like “I loved this film.”',
              'Converts words/subwords into model-specific vocabulary IDs.',
              'Runs DistilBERT forward pass to emit two raw logits.',
              'Applies softmax to turn logits into percentage shares.',
              'Returns highest-scoring label and confidence score.',
            ],
          },
          {
            type: 'p',
            text: 'Predict the first two labels before running. Expect positive and negative respectively. Inspect the third instead of assuming a single correct label. A typical result has the shape {"label":"POSITIVE","score":0.97}. That number is illustrative.',
          },
          { type: 'h2', text: 'Where does 0.97 come from?', id: 'hf04-softmax' },
          {
            type: 'p',
            text: 'Suppose the model produces two raw scores, called logits. Give negative a score of 0 and positive a score of 3.5. Softmax turns these into positive share e³·⁵ ÷ (1 + e³·⁵) ≈ 0.971. Equal scores produce a tie.',
          },
          {
            type: 'p',
            text: 'A 97% score in this example means the model strongly favours one label under its two-label setup. It does not tell you that 97 out of 100 similar predictions will be correct. Measuring that agreement is called checking calibration.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf04-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — When should I use a pipeline rather than calling the model directly?',
            blocks: [
              {
                type: 'p',
                text: 'Use a pipeline to establish a quick baseline. Call the tokenizer and model separately when you need to inspect tokens, control padding, examine all logits or change postprocessing.',
              },
            ],
          },
        ],
        code: {
          filename: 'lab_a_pipeline.py',
          label: 'Lab A · Sentiment Classifier',
          snippet: `from transformers import pipeline
MODEL = "distilbert/distilbert-base-uncased-finetuned-sst-2-english"
classify = pipeline("text-classification", model=MODEL, device=-1)
reviews = ["I loved this film.", "I did not love this film.",
           "Great acting, terrible ending."]
for review, result in zip(reviews, classify(reviews, truncation=True)):
    print(review, result["label"], round(result["score"], 3))`,
        },
      }
    ),
    makeHfLesson(
      'ft-hf-05-tokenizer-match',
      5,
      'Why must the tokenizer match the model?',
      'Lab 05 · Tokenizer & Masks',
      'Open the pipeline to inspect input_ids, rectangular padding, attention_mask, truncation, eval(), and inference_mode().',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A tokenizer converts text into vocabulary IDs and related inputs. Each ID selects a row in the model’s learned embedding table.',
        leadParagraphs: [
          'Imagine one dictionary maps “movie” to 42 and another maps “refund” to 42. If you send the second dictionary’s IDs into the first model, it may silently read the wrong meaning. Load the tokenizer from the same checkpoint and revision unless compatibility is documented.',
        ],
        table: {
          headers: ['Toy IDs', 'First', 'Second', 'Third', 'Fourth'],
          rows: [
            ['Row A', '12', '42', '18', 'PAD'],
            ['Mask A', '1', '1', '1', '0'],
            ['Row B', '12', '20', '42', '18'],
            ['Mask B', '1', '1', '1', '1'],
          ],
        },
        richBlocks: [
          {
            type: 'p',
            text: 'Continue in the same kernel as Lab A to avoid loading a second copy. AutoTokenizer and AutoModelForSequenceClassification are the classes you would use to load these pieces separately.',
          },
          {
            type: 'p',
            text: 'The two reviews become a rectangular batch. return_tensors="pt" requests PyTorch tensors. The double star in model(**batch) passes each field as a named argument. The result has shape [2, 2], one row per review and one column per label. softmax(dim=-1) normalises the label columns separately for each review. argmax finds the highest-scoring column.',
          },
          {
            type: 'p',
            text: 'Note — Illustration only: The real tokenizer supplies its own IDs and special markers.',
          },
          {
            type: 'p',
            text: 'Padding adds placeholders so short rows fit. The attention mask indicates which positions contain real input. A causal mask has a different job: it blocks future positions in next-token prediction. DistilBERT can read both directions.',
          },
          {
            type: 'p',
            text: 'Truncation discards tokens beyond a limit. If your review ends “but I would never recommend it”, losing the last sentence can change the result. Try max_length=6, inspect the tokens again and compare labels. Restore 64 afterwards.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf05-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why call both model.eval() and torch.inference_mode()?',
            blocks: [
              {
                type: 'p',
                text: 'eval switches layers such as dropout into evaluation behaviour. inference_mode disables gradient tracking and related bookkeeping. They solve different problems.',
              },
            ],
          },
        ],
        code: {
          filename: 'lab_b_open_pipeline.py',
          label: 'Lab B · Inspect Tensors',
          snippet: `import torch
tok, model = classify.tokenizer, classify.model
batch = tok(reviews[:2], padding=True, truncation=True,
            max_length=64, return_tensors="pt")
print(tok.convert_ids_to_tokens(batch["input_ids"][0].tolist()))
print(batch["input_ids"])
print(batch["attention_mask"])
model.eval()
with torch.inference_mode():
    logits = model(**batch).logits
print("Shape:", tuple(logits.shape))
for row in logits.softmax(dim=-1):
    i = row.argmax().item()
    print(model.config.id2label[i], round(row[i].item(), 3))`,
        },
      }
    ),
    makeHfLesson(
      'ft-hf-06-datasets-eval',
      6,
      'How do I evaluate a model on a dataset?',
      'Lab 06 · Datasets & Eval',
      'Build a labelled Dataset, inspect errors with filter(), load your own IMDB CSV, and avoid data leakage.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A dataset is a collection of examples with named fields. A labelled example includes the answer you expect the model to produce.',
        leadParagraphs: [
          'Imagine checking a movie reviewer. If you choose only obvious praise, even a program that always predicts positive will look excellent. Include both classes, negation and difficult wording. Keep a separate final set once you begin changing your approach.',
        ],
        richBlocks: [
          {
            type: 'p',
            text: 'One error changes this six-review score by 1/6, roughly 16.7 percentage points. That is why a small lab helps you inspect mistakes but makes a weak estimate of real-world performance.',
          },
          { type: 'h2', text: 'Use your own IMDB CSV', id: 'hf06-imdb' },
          {
            type: 'p',
            text: 'Place IMDB Dataset.csv in the notebook’s current folder. Run the second code tab only if you have that file. It assumes columns named review and sentiment. Inspect column_names first. A relative file path starts from the current working directory.',
          },
          {
            type: 'p',
            text: 'With one CSV, train is the default split name. It does not mean the model has trained on your data. map transforms each example. filter keeps matching examples. select chooses row indices. For a larger study, remove duplicates before splitting, use development data to make decisions and reserve the final test set for a single comparison.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf06-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What is data leakage?',
            blocks: [
              {
                type: 'p',
                text: 'Information from the final evaluation set influences your choices or training. If duplicate reviews appear in both groups, memorising the duplicates can inflate accuracy. Group related records before splitting.',
              },
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'lab_c_practice_dataset.py',
            label: 'Lab C · 6-Review Dataset',
            snippet: `from datasets import Dataset
ds = Dataset.from_dict({
    "text": ["A wonderful film.", "A terrible film.",
             "I would watch this again.", "I regret watching it.",
             "It was not bad at all.", "It was hardly entertaining."],
    "gold": ["POSITIVE", "NEGATIVE"] * 3
})
print(ds.column_names, ds[0])
pred = classify(list(ds["text"]), truncation=True)
checked = ds.add_column("prediction", [r["label"] for r in pred])
errors = checked.filter(lambda r: r["gold"] != r["prediction"])
print("Correct:", len(ds)-len(errors), "out of", len(ds))
for row in errors:
    print(row)`,
          },
          {
            filename: 'lab_c_imdb_csv.py',
            label: 'Optional · IMDB CSV',
            snippet: `from pathlib import Path
from datasets import load_dataset
path = Path("IMDB Dataset.csv")
print("Looking for", path.resolve())
if path.is_file():
    data = load_dataset("csv", data_files=str(path), split="train")
    print(data.column_names)
    if {"review", "sentiment"} <= set(data.column_names):
        data = data.map(lambda r: {"gold": r["sentiment"].strip().upper()})
        print(data[0]["gold"], data[0]["review"][:90])`,
          },
        ],
      }
    ),
    makeHfLesson(
      'ft-hf-07-local-generation',
      7,
      'How do I generate text locally?',
      'Lab 07 · Local Generation',
      'Download SmolLM2-135M-Instruct, save both model and tokenizer locally, apply its chat template, and slice away prompt tokens.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'Local inference means your computer runs the model’s calculations. The Hub provides files during download. Once everything is saved, the model can run from a local folder.',
        leadParagraphs: [
          'Start a fresh Python (HF 17) kernel to release the classifier. The small SmolLM2 instruction model is chosen for learning. It can repeat itself or make mistakes. Start with a short question whose answer you can check.',
        ],
        richBlocks: [
          {
            type: 'p',
            text: 'Auto classes read the configuration and choose an appropriate implementation. AutoModelForCausalLM includes the output layer for next-token prediction. AutoModel alone usually returns internal representations. A classification head instead scores a fixed set of labels.',
          },
          { type: 'h2', text: 'Why a chat template matters', id: 'hf07-template' },
          {
            type: 'p',
            text: 'You see a conversation with named roles. The model receives one sequence of tokens. A chat template adds role markers and separators in the format used during training. add_generation_prompt asks the template to mark the start of the assistant’s turn when the template supports it.',
          },
          {
            type: 'flow',
            steps: ['Messages', 'Chat template', 'Token IDs', 'Generate', 'Decode reply'],
            details: [
              'Starts as [{"role": "user", "content": question}].',
              'Applies the model’s exact role markers and generation prompt.',
              'Tokenizes with add_special_tokens=False to avoid double markers.',
              'Calls lm.generate(..., max_new_tokens=limit, do_sample=False).',
              'Slices off prompt IDs and decodes only newly generated tokens.',
            ],
          },
          {
            type: 'p',
            text: 'Because the template already supplies special markers, add_special_tokens=False avoids adding another set during tokenization. The decoder returns the original prompt followed by new tokens. If the prompt has 12 IDs and the output has 20, slicing from index 12 leaves eight new IDs. max_new_tokens limits the continuation. Generation may stop earlier.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf07-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why does the model repeat my question?',
            blocks: [
              {
                type: 'p',
                text: 'First inspect whether you decoded the entire sequence. Slice away the prompt. If repetition remains in the new tokens, inspect the chat template and try a clearer, shorter task.',
              },
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'lab_d_save_smol.py',
            label: 'Lab D · Save Locally',
            snippet: `from pathlib import Path
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM
repo = "HuggingFaceTB/SmolLM2-135M-Instruct"
tokenizer = AutoTokenizer.from_pretrained(repo)
lm = AutoModelForCausalLM.from_pretrained(repo).to("cpu").eval()
folder = Path.home() / "ai-phase-17" / "smol-local"
folder.mkdir(parents=True, exist_ok=True)
tokenizer.save_pretrained(folder)
lm.save_pretrained(folder)
print("Saved to", folder)`,
          },
          {
            filename: 'lab_d_ask.py',
            label: 'Lab D · Chat Template & Generate',
            snippet: `def ask(question, limit=48):
    messages = [{"role": "user", "content": question}]
    prompt = tokenizer.apply_chat_template(
        messages, tokenize=False, add_generation_prompt=True)
    batch = tokenizer(prompt, add_special_tokens=False, return_tensors="pt")
    with torch.inference_mode():
        result = lm.generate(**batch, max_new_tokens=limit, do_sample=False)
    start = batch["input_ids"].shape[1]
    return tokenizer.decode(result[0, start:], skip_special_tokens=True)

print(ask("Write one sentence explaining what a library is."))`,
          },
        ],
      }
    ),
    makeHfLesson(
      'ft-hf-08-offline-reload',
      8,
      'How do I prove the model can run offline?',
      'Lab 08 · Offline Proof',
      'Restart the kernel, enforce HF_HUB_OFFLINE=1 and local_files_only=True, and verify a brand-new reply.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'An offline reload starts a fresh process using only saved local files. A successful second answer in the same process might simply reuse a model already in memory.',
        leadParagraphs: [
          'Finish Lab D first. Restart the kernel. Disconnect the network for this exercise if convenient. Run the reload cell and then rerun only the ask function cell from Lab 07. The saved folder should contain both model and tokenizer files.',
        ],
        richBlocks: [
          {
            type: 'p',
            text: 'Ask a new question. For example, “Name one difference between a book and a newspaper.” A new reply after a disconnected restart demonstrates that this inference path can work locally. Restart the kernel before later online downloads to clear the environment variable set inside this session.',
          },
          {
            type: 'p',
            text: 'The Hub cache can share downloaded files between projects. The folder you saved is a separate copy for a predictable offline path. Keep enough disk space for both. Local inference does not automatically make every surrounding application private. Check where the notebook, logs and backups are stored.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf08-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What should I check when offline loading fails?',
            blocks: [
              {
                type: 'p',
                text: 'Print the resolved folder path. Look for configuration, complete weights and tokenizer files. If any are missing, return to the online setup and save both objects. Avoid passing the remote model name when the intention is to load a folder.',
              },
            ],
          },
        ],
        code: {
          filename: 'lab_offline_reload.py',
          label: 'Lab 08 · Offline Reload',
          snippet: `import os
os.environ["HF_HUB_OFFLINE"] = "1"
from pathlib import Path
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM
folder = Path.home() / "ai-phase-17" / "smol-local"
tokenizer = AutoTokenizer.from_pretrained(folder, local_files_only=True)
lm = AutoModelForCausalLM.from_pretrained(
    folder, local_files_only=True).to("cpu").eval()
print("Local checkpoint loaded")`,
        },
      }
    ),
    makeHfLesson(
      'ft-hf-09-peft-lora',
      9,
      'How does PEFT change a model?',
      'Lab 09 · PEFT & LoRA',
      'Freeze the base matrix, compute rank-r adapter savings interactively, and attach a LoRA adapter to SmolLM2.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'Parameter-efficient fine-tuning (PEFT) adapts a model by training a small subset of parameters or adding a small number of new ones. LoRA stands for low-rank adaptation.',
        leadParagraphs: [
          'Imagine your assistant understands product descriptions but keeps ignoring your preferred catalogue style. First try a clear instruction with examples. If errors persist across many products, train an adapter using approved descriptions and compare on products the model did not see during adaptation.',
        ],
        widget: 'hf-lora-rank',
        richBlocks: [
          { type: 'h2', text: 'A small calculation you can check', id: 'hf09-math' },
          {
            type: 'p',
            text: 'A fully trainable 1,024 × 1,024 matrix has 1,048,576 weights. LoRA freezes that matrix and adds an update built from two narrower matrices. For rank 8, one matrix is 8 × 1,024 and the other is 1,024 × 8. Together they contain 16,384 trainable numbers, or 1.5625% of the original count for this layer.',
          },
          {
            type: 'p',
            text: 'Think of the input travelling along two paths. The frozen layer computes its usual result. The adapter compresses the input into eight features and expands it again. The model adds the scaled adapter output to the original result. During training, the adapter learns a useful correction.',
          },
          {
            type: 'p',
            text: 'The percentage printed by print_trainable_parameters() describes the entire wrapped model. The earlier 1.5625% describes one example layer, so the values need not match. Actual training also needs tokenized examples, targets, a loss, an optimiser and evaluation.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf09-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Can I run a saved LoRA adapter by itself?',
            blocks: [
              {
                type: 'p',
                text: 'An ordinary adapter contains changes for a compatible base checkpoint. Load the matching base model and apply the adapter, or use a correctly merged full checkpoint.',
              },
            ],
          },
        ],
        code: {
          filename: 'lab_lora_inspect.py',
          label: 'Optional · Inspect LoRA Adapter',
          snippet: `from peft import LoraConfig, TaskType, get_peft_model
targets = ["q_proj", "v_proj"]
names = {name.split(".")[-1] for name, _ in lm.named_modules()}
assert set(targets) <= names, "Inspect this model's layer names first"
config = LoraConfig(task_type=TaskType.CAUSAL_LM, r=8,
                    lora_alpha=16, target_modules=targets)
adapted = get_peft_model(lm, config)
adapted.print_trainable_parameters()`,
          note: 'Run this last with a fresh copy of the model loaded in Lab 08. It attaches the adapter without running training.',
        },
        crossLink: {
          label: 'LoRA Concepts & Scaling',
          description: 'Review W + sBA update math and LoRA vs QLoRA trade-offs.',
          lessonId: 'ft-lora',
        },
      }
    ),
    makeHfLesson(
      'ft-hf-10-memory-qlora',
      10,
      'How much memory does a model need?',
      'Lab 10 · Memory & QLoRA',
      'Estimate raw weight GB across 32, 16, 8, and 4 bits and separate LoRA adaptation from weight quantization.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Quantisation stores numbers using fewer bits. QLoRA trains low-rank adapters while the frozen base weights are stored in a low-precision format, commonly four bits.',
        leadParagraphs: [
          'Suppose you keep 135 million numbers. At 32 bits each, divide by eight to convert bits to bytes. That gives 540 million bytes or 0.54 decimal GB. At 16 bits it becomes 0.27 GB. This is only the weight storage calculation.',
        ],
        widget: 'hf-memory-calc',
        richBlocks: [
          {
            type: 'p',
            text: 'During generation the computer also needs temporary working space and a KV cache. Quantised files can include scales and metadata. Training can require gradients and optimiser state. On a Mac, the operating system and applications share available memory. Avoid deciding that a model fits solely from the calculator.',
          },
          { type: 'h2', text: 'How QLoRA differs from ordinary LoRA', id: 'hf10-qlora' },
          {
            type: 'p',
            text: 'LoRA changes which parameters learn. Quantisation changes how precisely numbers are stored. QLoRA combines those ideas. The adapter can learn in higher precision while the original weights stay compressed. The runtime performs the necessary conversions for calculations. Hardware and software support vary, so this lesson uses the small CPU model for execution and treats QLoRA as a design exercise.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf10-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Does quantisation always make inference faster?',
            blocks: [
              {
                type: 'p',
                text: 'No. It can reduce memory traffic, but conversion overhead and available hardware kernels matter. Compare peak memory, response time and output quality on the same prompts.',
              },
            ],
          },
        ],
        crossLink: {
          label: 'QLoRA Overview',
          description: 'Compare LoRA vs QLoRA side by side.',
          lessonId: 'ft-qlora',
        },
      }
    ),
    makeHfLesson(
      'ft-hf-11-review-project',
      11,
      'Project — Build a local review assistant',
      'Lab 11 · Review Assistant Project',
      'Combine DistilBERT classification and SmolLM2 explanation across a clean kernel restart and evaluate 10 original reviews.',
      {
        sectionLabel: 'Hugging Face Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A two-stage application can use a classifier for a predictable label and a generator for a readable explanation. Each stage has a separate job and can be evaluated independently.',
        leadParagraphs: [
          'Combine both local checkpoints safely on an 8 GB Mac by saving the classifier output to JSON, restarting the kernel, and running the generator independently.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Review', 'Classify locally', 'Save label', 'Restart kernel', 'Generate explanation'],
            details: [
              'Start from a fictional movie review with mixed sentiment.',
              'Run DistilBERT locally to assign a binary label.',
              'Persist {"review": ..., "label": ...} to ~/ai-phase-17/review.json.',
              'Release classifier RAM before loading SmolLM2-135M-Instruct.',
              'Ask the generator for both liked and disliked points directly from the review text.',
            ],
          },
          { type: 'h2', text: 'Stage 3 — Show that it works', id: 'hf11-eval' },
          {
            type: 'p',
            text: 'A good explanation mentions praise for acting and disappointment with the ending. Flag claims about the music, cast names or plot because the input never mentioned them. A binary classifier must pick one label even when the review contains two opinions.',
          },
          {
            type: 'p',
            text: 'Use ten original reviews including two with negation and two with mixed opinions. Decide acceptable answers before running the models. Record the label, whether the explanation preserved both opinions, any invented detail and the time taken. Report mixed reviews separately. A forced binary label may be the wrong design for those cases.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'hf11-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why use two models when one generator can do both?',
            blocks: [
              {
                type: 'p',
                text: 'A classifier offers a small fixed label set and a predictable output structure. A generator adds flexibility at the cost of more computation. Compare the two-stage approach with one generator on the same examples. Pick the simpler design if it performs equally well.',
              },
            ],
          },
          {
            type: 'details',
            summary: 'Interview challenge — How would you reproduce a result next month?',
            blocks: [
              {
                type: 'p',
                text: 'Keep the checkpoint revision, Python package versions, tokenizer, template, generation settings, input examples and hardware details. Greedy decoding reduces sampling differences, though exact results can still vary across implementations.',
              },
            ],
          },
        ],
        codeExamples: [
          {
            filename: 'stage1_classify_save.py',
            label: 'Stage 1 · Save Label',
            snippet: `from pathlib import Path
import json
review = "I liked the acting, but the ending was disappointing."
result = classify(review, truncation=True)[0]
record = {"review": review, "label": result["label"]}
file = Path.home() / "ai-phase-17" / "review.json"
file.parent.mkdir(parents=True, exist_ok=True)
file.write_text(json.dumps(record), encoding="utf-8")
print(record)`,
          },
          {
            filename: 'stage2_explain.py',
            label: 'Stage 2 · Explain Review',
            snippet: `import json
from pathlib import Path
file = Path.home() / "ai-phase-17" / "review.json"
record = json.loads(file.read_text(encoding="utf-8"))
question = ("What did the reviewer like and dislike? "
            "Use only this review. " + record["review"])
print("Classifier:", record["label"])
print("Explanation:", ask(question, limit=60))`,
          },
        ],
        docLinks: [
          { source: 'Hugging Face', label: 'DistilBERT model card', url: 'https://huggingface.co/distilbert/distilbert-base-uncased-finetuned-sst-2-english' },
          { source: 'Hugging Face', label: 'SmolLM2 model card', url: 'https://huggingface.co/HuggingFaceTB/SmolLM2-135M-Instruct' },
          { source: 'Hugging Face', label: 'Install Transformers', url: 'https://huggingface.co/docs/transformers/en/installation' },
          { source: 'Hugging Face', label: 'Chat templates', url: 'https://huggingface.co/docs/transformers/en/chat_templating' },
          { source: 'Hugging Face', label: 'Load datasets', url: 'https://huggingface.co/docs/datasets/en/loading' },
          { source: 'Hugging Face', label: 'LoRA guide', url: 'https://huggingface.co/docs/peft/en/conceptual_guides/lora' },
          { source: 'Hugging Face', label: 'Quantisation and QLoRA', url: 'https://huggingface.co/docs/transformers/en/quantization/bitsandbytes' },
        ],
      }
    ),
  ],
};
