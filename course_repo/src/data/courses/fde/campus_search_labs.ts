import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'campus_search.py', snippet: '' };

function makeCampusSearchLab(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'fde-campus-search',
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

export const fdeCampusSearchModule: Module = {
  id: 'fde-campus-search',
  order: 2,
  title: 'Portfolio Project 01: Campus Search',
  shortTitle: 'Campus Search',
  description:
    'Build and evaluate an extractive local search API that quotes current handbook passages, declines uncertain or unsupported questions, and serves results with FastAPI.',
  tone: 'sage',
  lessons: [
    makeCampusSearchLab(
      'fde-cs-01-convincing-portfolio',
      1,
      'What makes a portfolio project convincing?',
      'Lab 01 · Portfolio Framing',
      'Can your search assistant say “I don’t know”? Start with eight current passages, exact quotations, and measurable limits.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A portfolio project is an application accompanied by evidence of what it can do, where it fails and why you made particular engineering choices.',
        leadParagraphs: [
          'In the earlier timetable service you published a timetable function through a local API. The caller had to know the exact day and action fields. This time a student can type “When does the library shut on Friday?” The service has to find the relevant rule among several documents and show where the answer came from.',
        ],
        callout: {
          kind: 'note',
          title: 'Notebook setup · Python 3.12 (Can your search assistant say “I don’t know”? )',
          body: 'Start with the notebook for the engineering lessons or run the app locally using the README in Lab 10. Both routes use the same eight current passages. Install: %pip install fastapi==0.141.1 scikit-learn==1.8.0 httpx==0.28.1 pydantic==2.13.4 uvicorn==0.52.1 starlette==1.6.0 and restart the kernel. No cloud account, model download or earlier files required.',
        },
        richBlocks: [
          { type: 'h3', text: 'Meet Campus Search' },
          {
            type: 'p',
            text: 'The user can ask a question, inspect the matching passage and check its source. When there is no strong match, the app can decline. Every answer is an exact quotation. This is an extractive retrieval application. A language model is optional for paraphrasing and is deliberately outside the measured baseline.',
          },
          {
            type: 'flow',
            steps: ['Question', 'Search current rules', 'Check match', 'Quote passage', 'Show source'],
            details: [
              'Natural-language query submitted by a student (e.g., “When does the library shut on Friday?”).',
              'Scores only active edition-2 passages with word and character TF-IDF.',
              'Applies day-match, threshold, and margin checks before accepting a candidate.',
              'Returns the exact handbook wording with no hallucinated paraphrase.',
              'Attaches edition, page number, and passage ID from document metadata.',
            ],
          },
          {
            type: 'p',
            text: 'The design trades expressive replies for reproducibility. You can run the project on your Mac without paying for a model or uploading a document. The search components are trained on the supplied passages. They cannot infer every synonym or resolve contradictory policies.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — Why begin with a retrieval baseline?',
            blocks: [
              {
                type: 'p',
                text: 'If a necessary rule never reaches the generator, rewriting the prompt may not help. A baseline lets you measure the value of each later change.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Inspect the records. The three timetable entries come from the fictional timetable service example. The other policies are new practice data.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_01_corpus.py',
                code: `import json, re, math
from pathlib import Path
from collections import Counter
from sklearn.feature_extraction.text import TfidfVectorizer
rows = [("DAY","OPEN","CLOSE"),("Monday","9 AM","6 PM"),
        ("Friday","9 AM","4 PM"),("Saturday","10 AM","2 PM")]
records = [{"id":d.lower(),"page":1,"edition":2,
            "text":f"The library opens at {a} and closes at {b} on {d}."}
           for d,a,b in rows[1:]]
records += [
    dict(id="renew",page=2,edition=2,text="Renew a book once unless another reader has reserved it."),
    dict(id="card",page=3,edition=2,text="Replace a lost library card at the service desk with photo ID."),
    dict(id="wifi",page=4,edition=2,text="Guest Wi-Fi access lasts two hours."),
    dict(id="print",page=5,edition=2,text="Printing costs two rupees per page."),
    dict(id="room",page=6,edition=2,text="Reserve a study room for up to 90 minutes."),
    dict(id="old",page=1,edition=1,text="The library closes at 6 PM on Friday.")]
print(len(records),"passages")
print(records[1],records[-1])`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `9 passages
{'id': 'friday', 'page': 1, 'edition': 2, 'text': 'The library opens at 9 AM and closes at 4 PM on Friday.'} {'id': 'old', 'page': 1, 'edition': 1, 'text': 'The library closes at 6 PM on Friday.'}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeCampusSearchLab(
      'fde-cs-02-trusted-document',
      2,
      'Which document should the system trust?',
      'Lab 02 · Edition Filtering',
      'Filter to the active edition and validate IDs before building the index so retired rules cannot outrank current policy.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A corpus is the collection of source material available to search. A chunk is one searchable piece. Each chunk needs a stable identifier and enough context to interpret it.',
        leadParagraphs: [
          'The Friday timetable appears twice. An earlier edition says 6 PM, the current one says 4 PM. Both are excellent keyword matches. Ranking alone cannot tell you which policy is active. Select the edition before building the index.',
        ],
        richBlocks: [
          { type: 'h3', text: 'Keep each rule with its exception' },
          {
            type: 'p',
            text: 'A short rule makes a useful chunk because readers can verify it quickly. If you split the renewal rule after “once”, the restriction on reserved books disappears. If you combine the whole handbook, a citation to that document gives the reader little guidance.',
          },
          {
            type: 'p',
            text: 'Our reference is a triple of edition, page and passage ID. Two days share the same page, so page alone would be ambiguous. For your own file, preserve its name, revision and section as well.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — What changes when a rule is updated?',
            blocks: [
              {
                type: 'p',
                text: 'Create the new edition, validate its records and rebuild the index. Update the version used by the service and its cache. Preserve the old edition separately if earlier decisions must be auditable.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Check that the old Friday entry is absent. Try a duplicate ID to see the validation failure.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_02_current.py',
                code: `def current(records,edition=2):
    docs = [r for r in records if r["edition"]==edition]
    if not docs or len({r["id"] for r in docs})!=len(docs):
        raise ValueError("Expected nonempty edition with unique IDs")
    if any(not r["text"].strip() or r["page"]<1 for r in docs):
        raise ValueError("Invalid passage")
    return docs
docs = current(records)
print([r["id"] for r in docs])
assert len(docs)==8 and all(r["id"]!="old" for r in docs)`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `['monday', 'friday', 'saturday', 'renew', 'card', 'wifi', 'print', 'room']`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeCampusSearchLab(
      'fde-cs-03-baseline',
      3,
      'How do we build a baseline?',
      'Lab 03 · Overlap Baseline',
      'Count distinct shared words to build an explainable reference score — and watch exact-word mismatch and tie-breaking fail visibly.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A baseline is a simple system that sets a reference score. Here we count the distinct words a question and passage share.',
        leadParagraphs: [
          'Try “Can I print a document?” A human relates print to printing. A literal search sees two different words. In contrast, “lost card” contains two precise clues. This makes a useful baseline because you can explain each match directly.',
        ],
        richBlocks: [
          { type: 'h3', text: 'What can go wrong with a tie?' },
          {
            type: 'p',
            text: 'Suppose a visitor asks for Sunday library hours. Several passages contain library, but none mentions Sunday. A naive algorithm that always returns the first tied result will give the wrong day. Our baseline breaks ties by document order, so that failure is visible.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — Why avoid changing many features at once?',
            blocks: [
              {
                type: 'p',
                text: 'If a system improves after adding three changes, you cannot tell which one caused the gain. Compare one change at a time on the same questions when you need to attribute an improvement.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Watch the baseline handle an exact phrase, a paraphrase and a missing day.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_03_baseline.py',
                code: `stop = set("a the is can i on at it for of to what when do does how my in".split())
def words(s):
    return set(re.findall(r"[a-z0-9]+",s.lower()))-stop

def baseline(question):
    overlap = [len(words(question)&words(d["text"])) for d in docs]
    return docs[overlap.index(max(overlap))]["id"] if max(overlap) else None

for q in ["lost card","Can I print a document?","Sunday library hours"]:
    print(q,"→",baseline(q))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `lost card → card
Can I print a document? → None
Sunday library hours → monday`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeCampusSearchLab(
      'fde-cs-04-tfidf',
      4,
      'How can TF-IDF improve search?',
      'Lab 04 · Word + Char TF-IDF',
      'Combine word-level and character n-gram TF-IDF scores so exact keywords and spelling variants like print/printing both register.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'TF-IDF gives a word more weight when it helps distinguish a passage from other passages. Character n-grams are short overlapping character sequences that can match related spellings.',
        leadParagraphs: [
          'Consider print and printing. The three-character pieces pri, rin and int occur in both. A character index can pick up those shared fragments. A word index still helps with exact terms like Friday. We combine their similarity scores with a weighted average.',
        ],
        widget: 'campus-tfidf-weight',
        richBlocks: [
          { type: 'h3', text: 'Fit once, search many times' },
          {
            type: 'p',
            text: 'fit_transform learns a vocabulary and term weights from the documents and transforms the documents into a sparse matrix. Each row is a passage. Each column represents a feature. At request time transform uses that existing vocabulary on the question. Fitting a new vocabulary separately for each question would misalign the columns.',
          },
          {
            type: 'p',
            text: 'Both vectorizers produce unit-length rows for nonempty representations. Their dot product with a unit query gives cosine similarity. An empty query vector contributes zero. We assign 55% to word similarity and 45% to character similarity as a starting choice. The result is a ranking score, not a probability of correctness.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — Is this semantic search?',
            blocks: [
              {
                type: 'p',
                text: 'It is lexical retrieval with partial spelling matches. It can connect print to printing, but unrelated words such as shut and close may need a learned encoder or a carefully maintained synonym map.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Inspect the two matrix shapes and the best three candidate scores. Notice why the rare weekday matters.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_04_tfidf.py',
                code: `def tokenize(s):
    return " ".join(sorted(words(s)))
texts = [tokenize(r["text"]) for r in docs]
word_index = TfidfVectorizer()
char_index = TfidfVectorizer(analyzer="char_wb",ngram_range=(3,5))
W = word_index.fit_transform(texts)
C = char_index.fit_transform(texts)

def rank(question,weight=0.55):
    q = [tokenize(question)]
    w = (W @ word_index.transform(q).T).toarray().ravel()
    c = (C @ char_index.transform(q).T).toarray().ravel()
    scores = weight*w+(1-weight)*c
    return sorted([(float(s),d) for s,d in zip(scores,docs)],key=lambda x:-x[0])
print(W.shape,C.shape)
for q in ["Friday library","print a document"]:
    print(q,[(r["id"],round(s,3)) for s,r in rank(q)[:3]])`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `(8, 44) (8, 452)
Friday library [('friday', 0.64), ('monday', 0.227), ('saturday', 0.205)]
print a document [('print', 0.167), ('monday', 0.0), ('friday', 0.0)]`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeCampusSearchLab(
      'fde-cs-05-abstention',
      5,
      'When should a search assistant decline?',
      'Lab 05 · Abstention Rules',
      'Combine day matching, a minimum score threshold, and a runner-up margin so the assistant declines weak or ambiguous matches.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'Abstention means withholding an answer when the available evidence is inadequate. A score threshold checks whether the best match is strong enough. A margin checks how far ahead it is of the next match.',
        leadParagraphs: [
          'Imagine the best two scores are 0.51 and 0.50. A high first score alone hides uncertainty. The margin is just 0.01. Returning a clarification can be more useful than guessing. For 0.51 and 0.12 the margin is 0.39, a stronger reason to choose the first passage.',
        ],
        richBlocks: [
          { type: 'h3', text: 'A rule for dates' },
          {
            type: 'p',
            text: 'If a question names a day, require the selected passage to contain that same day. This prevents a missing Sunday row from turning into Monday hours. It also declines multi-day comparisons because our app selects only one passage. The response says it could not identify one supported passage. It never claims the library is closed.',
          },
          {
            type: 'p',
            text: 'Our thresholds are design choices. Raising them can suppress weak matches but lose useful answers. Lowering them can increase coverage at the expense of incorrect claims. Measure both kinds of failure.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — Does a wide margin prove the passage answers the question?',
            blocks: [
              {
                type: 'p',
                text: 'No. The best of unrelated results may still lead by a large margin. For example, the only record mentioning a room could win a question about a room deposit even though it only discusses booking duration.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Change the threshold in one call and inspect why the request was accepted or declined.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_05_search.py',
                code: `week = set("monday tuesday wednesday thursday friday saturday sunday".split())
def search(question,threshold=0.25,margin=0.06):
    ranked = rank(question)
    top,doc = ranked[0]
    gap = top-ranked[1][0]
    required = words(question)&week
    reason = "matched"
    if not required.issubset(words(doc["text"])):
        reason = "day mismatch"
    elif top<threshold:
        reason = "weak match"
    elif gap<margin:
        reason = "ambiguous"
    answer = doc if reason=="matched" else None
    return {"passage":answer,"reason":reason,"score":round(top,3),"gap":round(gap,3)}
for q in ["Friday library","Sunday library hours","library","lost card"]:
    print(q,search(q))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Friday library {'passage': {'id': 'friday', 'page': 1, 'edition': 2, 'text': 'The library opens at 9 AM and closes at 4 PM on Friday.'}, 'reason': 'matched', 'score': 0.64, 'gap': 0.413}
Sunday library hours {'passage': None, 'reason': 'day mismatch', 'score': 0.324, 'gap': 0.063}
library {'passage': None, 'reason': 'ambiguous', 'score': 0.36, 'gap': 0.0}
lost card {'passage': {'id': 'card', 'page': 3, 'edition': 2, 'text': 'Replace a lost library card at the service desk with photo ID.'}, 'reason': 'matched', 'score': 0.461, 'gap': 0.451}`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeCampusSearchLab(
      'fde-cs-06-threshold-selection',
      6,
      'How do we choose a threshold fairly?',
      'Lab 06 · Threshold Selection',
      'Sweep thresholds on a development set and break ties toward the stricter value before touching the held-out evaluation questions.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A development set helps you choose settings. A held-out test set estimates performance after the settings have been fixed. Mixing them produces an overly optimistic result.',
        leadParagraphs: [
          'In this exercise each question has one expected passage ID or None when no passage should be returned. A correct ID measures retrieval. It does not establish that a generated sentence is true. A missing answer counts as an error if the correct passage exists.',
        ],
        richBlocks: [
          { type: 'h3', text: 'Choose before looking' },
          {
            type: 'p',
            text: 'We compare three thresholds on six development questions. The objective counts every correct decision equally. In a tie we prefer the stricter threshold. If the cost of an invented answer is much higher than the cost of a refusal, you might instead penalise unsupported matches more heavily.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — Why keep an untouched set if the collection is tiny?',
            blocks: [
              {
                type: 'p',
                text: 'It helps reveal whether the choices transfer to wording you did not tune against. With very few questions, even a single mistake changes the percentage considerably. Report counts as well as rates.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Run the sweep and record the chosen value before opening the next lesson.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_06_threshold.py',
                code: `dev = [("Friday library","friday"),("renew book","renew"),("lost card","card"),
       ("guest wifi","wifi"),("library",None),("school bus",None)]
def selected(q,t):
    p = search(q,t)["passage"]
    return p["id"] if p else None
trials = [(sum(selected(q,t)==expected for q,expected in dev),t)
          for t in (0.15,0.25,0.35)]
print("Correct and threshold:",trials)
threshold = max(trials)[1]
print("Chosen:",threshold)`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Correct and threshold: [(6, 0.15), (6, 0.25), (6, 0.35)]
Chosen: 0.35`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeCampusSearchLab(
      'fde-cs-07-error-analysis',
      7,
      'What did the new system actually improve?',
      'Lab 07 · Held-Out Evaluation',
      'Compare Overlap (7/10) against Combined pipeline (8/10) and inspect the printing miss and study room deposit error.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'Error analysis means reviewing individual failures and grouping them by cause. A total score is useful for comparison. The actual mistakes tell you where to invest next.',
        leadParagraphs: [
          'The new questions use different wording. Some contain a clear equivalent of a known term. Others mention an unsupported topic alongside a word found in the handbook. The expected labels are teaching judgements for this fictional corpus.',
        ],
        richBlocks: [
          {
            type: 'bars',
            title: 'Correct decisions on ten practice questions',
            items: [
              { label: 'Overlap · 7/10', pct: 70 },
              { label: 'Combined pipeline · 8/10', pct: 80 },
            ],
            caption:
              'The revised system avoided the Sunday mismatch. It still missed printing and returned a booking duration for a deposit question. This compares complete pipelines, not just the effect of TF-IDF.',
          },
          { type: 'h3', text: 'Inspect the hardest example' },
          {
            type: 'p',
            text: 'Ask for the deposit for a study room. The room passage gives its booking duration. Returning that passage does not answer the deposit question. A citation can be genuine while the answer remains incomplete. Keep this case as a regression example for a future answerability check.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — Can you give credit for a useful but incomplete passage?',
            blocks: [
              {
                type: 'p',
                text: 'That depends on the product. A search engine may count a related document as useful. An answer assistant should distinguish partial evidence from a complete answer. This project deliberately uses strict labels for unsupported questions.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Compare both systems. Do not tune on these results and then report the same set as fresh evaluation.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_07_eval.py',
                code: `held = [("What time does the library shut on Friday?","friday"),
        ("Can I print a document?","print"),("Sunday library hours",None),
        ("study room deposit",None),("replacement card","card"),
        ("How many times can I renew?","renew"),("car parking",None),
        ("Saturday opening","saturday"),("reserve a room","room"),
        ("Monday closing","monday")]
def measure(fn):
    pairs = [(q,y,fn(q)) for q,y in held]
    errors = [(q,y,p) for q,y,p in pairs if y!=p]
    return len(pairs)-len(errors), errors
for name,fn in [("Overlap",baseline),("Combined",lambda q:selected(q,threshold))]:
    count,errors = measure(fn)
    print(name,count,"/",len(held))
    for row in errors: print("Question, expected, returned:",row)`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Overlap 7 / 10
Question, expected, returned: ('Can I print a document?', 'print', None)
Question, expected, returned: ('Sunday library hours', None, 'monday')
Question, expected, returned: ('study room deposit', None, 'room')
Combined 8 / 10
Question, expected, returned: ('Can I print a document?', 'print', None)
Question, expected, returned: ('study room deposit', None, 'room')`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeCampusSearchLab(
      'fde-cs-08-serving-api',
      8,
      'How do we serve results through an API?',
      'Lab 08 · FastAPI Endpoint',
      'Expose POST /ask with strict Pydantic validation while distinguishing HTTP 200 abstentions from HTTP 422 malformed requests.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'An API endpoint is a stable entry point for another program. The request contains a question. The response carries either a matching passage or a reason for declining.',
        leadParagraphs: [
          'The earlier timetable service required the caller to supply separate fields. This version accepts a short natural-language query. Validation trims whitespace, rejects empty input and limits request length. It makes no call to a hosted model.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Browser', 'POST /ask', 'TF-IDF index', 'Evidence check', 'JSON response'],
            details: [
              'Sends a natural-language question payload to the local server.',
              'Validates non-empty trimmed text (max 300 chars) and forbids extra keys.',
              'Computes weighted word and character cosine similarity over edition 2.',
              'Checks required weekday match, score threshold, and runner-up margin.',
              'Returns HTTP 200 with passage or abstention reason; HTTP 422 for bad input.',
            ],
          },
          {
            type: 'p',
            text: 'A valid question with missing evidence is still a successful HTTP request. A blank question violates the input contract and returns 422. Use this distinction so the interface can offer useful instructions without misreporting every decline as a system outage.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — Why return the original passage instead of an answer string alone?',
            blocks: [
              {
                type: 'p',
                text: 'The interface can display its source, page and edition. A developer can trace which passage won and inspect the gap to the runner-up without storing the user’s entire conversation.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Send three requests directly to FastAPI in memory. No server port is required here.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_08_api.py',
                code: `from fastapi import FastAPI
from pydantic import BaseModel, ConfigDict, Field
app = FastAPI(title="Campus Search")
class Query(BaseModel):
    model_config = ConfigDict(extra="forbid",str_strip_whitespace=True)
    question:str = Field(min_length=1,max_length=300)

@app.post("/ask")
def ask(body:Query):
    return search(body.question,threshold)
from fastapi.testclient import TestClient
client = TestClient(app)
for question in ["Friday library","Sunday library hours","   "]:
    resp = client.post("/ask",json={"question":question})
    print(resp.status_code,resp.json().get("reason","validation error"))
assert resp.status_code==422`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `200 matched
200 day mismatch
422 validation error`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeCampusSearchLab(
      'fde-cs-09-ui-contract',
      9,
      'What should the user see?',
      'Lab 09 · UI & Contract Checks',
      'Show the passage, edition, and abstention reason clearly, and protect key behaviors with five targeted API assertions.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A search interface should help a reader verify the result and recover when the answer is missing. The score is a debugging aid. The passage and its source are the evidence.',
        leadParagraphs: [
          'Open the included project and ask about Friday. Notice the current edition and the exact opening and closing times. Next try Sunday. The interface invites you to rephrase and keeps the reason visible. It avoids implying that a missing rule means the campus is closed.',
        ],
        richBlocks: [
          { type: 'h3', text: 'Test the contract before publishing' },
          {
            type: 'p',
            text: 'The following exercise checks that the service never cites the retired edition, declines a missing day and rejects malformed requests. These checks protect key behaviours. The broader evaluation still has documented failures. Passing five assertions cannot establish unrestricted accuracy.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — Why keep the web page and API on the same local server?',
            blocks: [
              {
                type: 'p',
                text: 'For this small demo the browser can send a relative request to /ask. That simplifies setup. A public deployment would also require appropriate authentication, access controls, resource limits and monitoring.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Read each assertion and predict which would fail if you accidentally indexed edition 1.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_09_checks.py',
                code: `def request(q):
    return client.post("/ask",json={"question":q})
assert request("Friday library").json()["passage"]["edition"]==2
assert "4 PM" in request("Friday library").json()["passage"]["text"]
assert request("Sunday library hours").json()["passage"] is None
assert request("   ").status_code==422
assert client.post("/ask",json={"question":"test","other":1}).status_code==422
print("Five API checks passed.")`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `Five API checks passed.`,
                  },
                ],
              },
            ],
          },
        ],
      }
    ),
    makeCampusSearchLab(
      'fde-cs-10-presenting-project',
      10,
      'How do I present the finished project?',
      'Lab 10 · Demo & Run README',
      'Walk through problem, edition filtering, measured results, and the deposit failure — plus full local startup commands.',
      {
        sectionLabel: 'Portfolio Project 01 · Campus Search',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A portfolio demonstration is a short walkthrough of the problem, architecture, measured results and known limits. Lead with a real user question.',
        leadParagraphs: [
          'Start the local app using the README commands below. Demonstrate Friday, then Sunday. Explain why filtering by edition happens before ranking. Show an exact match and a spelling variation. Finally try the deposit question. Describe the extra evidence the assistant needs before it can answer.',
        ],
        richBlocks: [
          { type: 'h3', text: 'What to build next in this project' },
          {
            type: 'p',
            text: 'Replace the fictional records with a public handbook you have permission to use. Preserve its page and edition metadata. Write fresh questions before tuning. A useful extension is to compare the current retriever with a sentence encoder using the same evaluation procedure. Add generation only after checking whether the relevant facts reach the prompt.',
          },
          {
            type: 'p',
            text: 'The notebook and the ZIP are independent. The notebook teaches the components and the ZIP contains an executable service, browser page, corpus, evaluation script and local checks. No notebook state is needed by the server.',
          },
          {
            type: 'details',
            summary: 'Interview challenge — How would you explain the project in an interview?',
            blocks: [
              {
                type: 'p',
                text: 'I built a local passage search API. I compared literal overlap with word and character TF-IDF, filtered obsolete sources and used a score margin to decline uncertain matches. I recorded where topic similarity was insufficient and separated search quality from answer quality.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Note — Experiment: Generate a short report in memory. Add your own fresh evaluation cases before making claims about real users.',
          },
          {
            type: 'details',
            summary: 'Python lab with output',
            blocks: [
              {
                type: 'code',
                label: 'lab_10_report.py',
                code: `report = {"corpus_size":len(docs),"held_out_questions":len(held),
          "overlap_correct":measure(baseline)[0],
          "combined_correct":measure(lambda q:selected(q,threshold))[0],
          "threshold":threshold,"generator":"none"}
print(json.dumps(report,indent=2))`,
              },
              {
                type: 'details',
                summary: 'Show output',
                blocks: [
                  {
                    type: 'code',
                    code: `{
  "corpus_size": 8,
  "held_out_questions": 10,
  "overlap_correct": 7,
  "combined_correct": 8,
  "threshold": 0.35,
  "generator": "none"
}`,
                  },
                ],
              },
            ],
          },
          { type: 'h3', text: 'Run the project' },
          {
            type: 'code',
            label: 'README.md',
            code: `# Campus Search
Local demonstration for Python 3.12. Unzip the project, open Terminal in the folder containing app.py, and run

    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install -r requirements.txt
    python checks.py
    python evaluate.py
    python -m uvicorn app:app --host 127.0.0.1 --port 8000

Open http://127.0.0.1:8000 and try the four example questions. Stop with Control+C.
No keys or hosted models. Installation needs internet. No personal information is needed.
The service indexes edition 2 of handbook.json at startup. Restart after editing it.
Records need unique IDs per edition, positive page numbers and nonempty text.
The scorer combines word and character TF-IDF. It returns a quotation or declines, with no generative step.
The threshold is fixed from the notebook development set. Evaluation compares two complete pipelines on ten teaching questions. The sample is too small for general accuracy claims.
A study room deposit question can return an irrelevant duration rule. Do not treat search results as verified answers.
The service is intended for a private local demo only. Do not expose it publicly.`,
          },
        ],
        crossLink: {
          label: 'Next: Campus Evidence (Portfolio Project 02)',
          description: 'Fix the printing miss and study room deposit error with query expansion and an evidence gate.',
          lessonId: 'fde-ce-01-good-search-bad-answer',
        },
      }
    ),
  ],
};
