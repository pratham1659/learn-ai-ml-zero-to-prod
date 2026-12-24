import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'lab.py', snippet: '' };

function makeLangChainLab(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'genai-langchain-lcel-labs',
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

export const genaiLangChainLabs: Module = {
  id: 'genai-langchain-lcel-labs',
  order: 11,
  title: 'LangChain & LCEL Labs',
  shortTitle: 'LangChain Labs',
  description:
    'Hands-on Labs 01–06 using real langchain-core packages: prompt templates, chat models, output parsers, Runnables, strict Pydantic schemas, and connecting a retriever to a chain.',
  tone: 'sage',
  lessons: [
    makeLangChainLab(
      'genai-lc-lab-01-what-langchain-does',
      1,
      'What does LangChain do?',
      'Lab 01 · What LangChain Does',
      'Pass inputs cleanly between prompts, models, retrievers, and parsers — and hand control to a graph when results change the next step.',
      {
        sectionLabel: 'LangChain Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'LangChain provides reusable components for building applications around language models. LangGraph helps you control the order in which steps run, the data they share and when they pause or stop.',
        leadParagraphs: [
          'Imagine a student asks “Can I renew a reserved book?” Your retriever finds a rule on page 3. Now your application needs to decide what happens next. If it finds a rule, show the evidence. If no rule applies, ask for clarification. If someone requests a change to their loan, pause for approval.',
        ],
        callout: {
          kind: 'note',
          title: 'Setup · Python 3.11 or 3.12 (From chains to decisions)',
          body: 'Build a handbook assistant that shows its evidence, asks for clarification and pauses before a simulated loan change. Install once in Jupyter with %pip install langchain-core==1.9.6 langgraph==1.3.6 and restart the kernel. All examples use the real framework packages with a scripted chat response and fictional library data.',
        },
        richBlocks: [
          {
            type: 'flow',
            steps: ['Question', 'Find a rule', 'Format evidence', 'Return a reply'],
            details: [
              'A user question enters the chain (e.g. “Can I renew a reserved book?”).',
              'The retriever searches filtered handbook records and returns page 3.',
              'A prompt template or formatter wraps the passage with its [pN] label.',
              'The model/parser produces a reply alongside supporting page evidence.',
            ],
          },
          {
            type: 'p',
            text: 'A chain is useful when every request follows the same steps. A graph is useful when a result changes which step runs next. A graph can contain a chain as one step. Neither requires a paid model to learn the mechanics.',
          },
          { type: 'h2', text: 'Set up the notebook on your Mac', id: 'lc01-setup' },
          {
            type: 'p',
            text: 'Use a Python 3.11 or 3.12 Jupyter kernel. If the imports fail, run the installation cell near the top of the notebook, restart the kernel and choose Run All. The installation needs internet. The exercises then use local rules and a scripted chat model. The model produces a fixed answer so you can focus on the plumbing.',
          },
          {
            type: 'p',
            text: 'The examples reuse the actual eight handbook records from the Advanced RAG Labs. They are embedded here so that you can move this notebook anywhere. We keep only edition 2 and the student or all audiences. Notice how page 2 and page 5 disappear for different reasons.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lc01-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Is LangChain a model like SmolLM2?',
            blocks: [
              {
                type: 'p',
                text: 'No. SmolLM2 predicts tokens. LangChain gives your program a common way to pass inputs between a prompt, a model and other steps. LangGraph can run ordinary Python functions even without a chat model.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Inspect the selected page numbers below. Why are pages 2 and 5 absent?',
          },
        ],
        code: {
          filename: 'lab01_langchain_setup.py',
          label: 'Lab 01 · Packages & Corpus',
          snippet: `from importlib.metadata import version
print("Packages:",version("langchain-core"),version("langgraph"))
pages = [
    ("loans", "student", 2, "Students can borrow books for 14 days."),
    ("staff", "staff", 2, "Staff can borrow books for 30 days."),
    ("renew", "all", 2, "You can renew a book once unless another reader has reserved it."),
    ("hours", "all", 2, "The library opens at 9 am and closes at 6 pm on weekdays."),
    ("old", "student", 1, "Students can borrow books for 21 days."),
    ("pass", "student", 2, "A lost library card can be replaced at the service desk. Bring photo ID."),
    ("desk", "all", 2, "The service desk is on the ground floor."),
    ("code", "all", 2, "Error BK-203 means the book is reserved. Contact the service desk.")
]

rules = {key:(i,text) for i,(key,role,edition,text) in enumerate(pages,1)
         if role in ("student","all") and edition==2}
print({k:p for k,(p,t) in rules.items()})
assert set(rules)=={"loans","renew","hours","pass","desk","code"}

# Expected Output:
# Packages: 1.9.6 1.3.6
# {'loans': 1, 'renew': 3, 'hours': 4, 'pass': 6, 'desk': 7, 'code': 8}`,
          note: 'Page 2 is excluded because role == "staff", and page 5 is excluded because edition == 1.',
        },
        crossLink: {
          label: 'LangChain vs LangGraph',
          description: 'See when a linear LCEL chain suffices versus when to step up to a StateGraph.',
          lessonId: 'm1-l2-langchain-vs-langgraph',
        },
      }
    ),
    makeLangChainLab(
      'genai-lc-lab-02-prompt-template',
      2,
      'How does a prompt template work?',
      'Lab 02 · Prompt Templates',
      'Separate fixed system instructions from runtime evidence and question slots using ChatPromptTemplate.',
      {
        sectionLabel: 'LangChain Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A prompt template is a reusable pattern with slots for values you supply when the application runs.',
        leadParagraphs: [
          'Imagine a library form with two empty boxes. The librarian fills in the relevant policy and the reader’s question. The instruction at the top stays the same. A template makes those boundaries visible and avoids rebuilding the whole prompt by hand.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Three roles to recognise', id: 'lc02-roles' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'System message — Sets application instructions and fallback rules.',
              'Human message — Contains the request or user-provided input.',
              'AI message — Represents the assistant’s reply.',
            ],
          },
          {
            type: 'p',
            text: 'A role is part of the message structure. It is more than a word printed in front of a sentence. In the lab, ChatPromptTemplate.from_messages defines the pattern. invoke fills its slots and creates a prompt value. to_messages lets you inspect the resulting message list. No language model has run yet.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lc02-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why keep the evidence in its own placeholder?',
            blocks: [
              {
                type: 'p',
                text: 'It lets you inspect which text reached the model and reuse a single instruction across many questions. Templates do not establish that a document is trustworthy. Treat retrieved text as evidence and keep application permissions in code.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Change the question below. Observe that the instructions stay fixed and that the template does not answer anything.',
          },
        ],
        code: {
          filename: 'lab02_prompt_template.py',
          label: 'Lab 02 · ChatPromptTemplate',
          snippet: `from langchain_core.prompts import ChatPromptTemplate
template = ChatPromptTemplate.from_messages([
    ("system","Use only the evidence. Cite its page. If insufficient, say Unknown."),
    ("human","Evidence: {evidence}\\nQuestion: {question}")
])
example = {"question":"Can I renew a reserved book?",
           "evidence":"[p3] "+rules["renew"][1]}
print("Slots:",template.input_variables)
for message in template.invoke(example).to_messages():
    print(message.type, "→",message.content)

# Expected Output:
# Slots: ['evidence', 'question']
# system → Use only the evidence. Cite its page. If insufficient, say Unknown.
# human → Evidence: [p3] You can renew a book once unless another reader has reserved it.
# Question: Can I renew a reserved book?`,
          note: 'Uses rules from Lab 01. Inspecting template.invoke(...).to_messages() lets you debug prompts before calling any LLM.',
        },
        crossLink: {
          label: 'Interactive LCEL Chain Lab',
          description: 'Step visually through Prompt → Model → Pydantic Parser.',
          lessonId: 'genai-m6-l1-lcel-chain',
        },
      }
    ),
    makeLangChainLab(
      'genai-lc-lab-03-models-parsers',
      3,
      'How do chat models and output parsers fit together?',
      'Lab 03 · Models & Parsers',
      'Pipe template → chat model → StrOutputParser using LCEL and inspect what metadata parsers strip away.',
      {
        sectionLabel: 'LangChain Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A chat model accepts messages and returns an assistant message. An output parser converts the result into a shape the next component can use.',
        leadParagraphs: [
          'Think of a parcel. The response object can carry the message plus information such as identifiers or usage details. StrOutputParser extracts the text for display. Once you convert to a string, you cannot inspect the discarded fields through that string.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Input dictionary', 'Prompt value', 'AI message', 'Plain text'],
            details: [
              'Starts as {"question": ..., "evidence": ...}.',
              'ChatPromptTemplate renders typed system and human messages.',
              'The chat model returns an AIMessage carrying content plus metadata.',
              'StrOutputParser extracts plain text for display or downstream steps.',
            ],
          },
          { type: 'h2', text: 'Follow one request in two ways', id: 'lc03-two-ways' },
          {
            type: 'p',
            text: 'First call each step separately. Then connect them with the pipe character. LangChain Expression Language (LCEL) uses this operator to send one step’s output into the next. The connected expression is itself runnable. Both approaches should produce the same answer here.',
          },
          {
            type: 'p',
            text: 'FakeListChatModel is a real LangChain testing component with scripted outputs. It does not understand the rule. Ask about parking and it will still repeat the renewal answer. This deliberate limitation shows why a working chain is only one part of a useful application.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lc03-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Does a text parser check whether the answer is true?',
            blocks: [
              {
                type: 'p',
                text: 'No. It extracts text. Source checking, business rules and evaluation need separate logic. A response can be easy to parse and factually wrong.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Predict the types before running. Replace the question with one about parking to expose the scripted model.',
          },
        ],
        code: {
          filename: 'lab03_models_parsers.py',
          label: 'Lab 03 · LCEL Pipe',
          snippet: `from langchain_core.language_models.fake_chat_models import FakeListChatModel
from langchain_core.output_parsers import StrOutputParser
fake = FakeListChatModel(responses=["No. A reservation prevents renewal. [p3]"])
parser = StrOutputParser()
message = fake.invoke(template.invoke(example))
print(type(message).__name__, "→",type(parser.invoke(message)).__name__)
chain = template | fake | parser
print(chain.invoke(example))
print("Deliberate mismatch:",chain.invoke({**example,"question":"Is parking free?"}))

# Expected Output:
# AIMessage → TextAccessor
# No. A reservation prevents renewal. [p3]
# Deliberate mismatch: No. A reservation prevents renewal. [p3]`,
          note: 'Notice FakeListChatModel repeats the scripted reply even for “Is parking free?” — proving syntax/plumbing ≠ factual checking.',
        },
        crossLink: {
          label: 'Interactive LCEL Chain Lab',
          description: 'Explore typed chains with PromptTemplate, LLM, and structured parser.',
          lessonId: 'genai-m6-l1-lcel-chain',
        },
      }
    ),
    makeLangChainLab(
      'genai-lc-lab-04-runnable',
      4,
      'What is a Runnable?',
      'Lab 04 · Runnables',
      'Use invoke, batch, stream, RunnableLambda, RunnableParallel, and RunnablePassthrough with one uniform interface.',
      {
        sectionLabel: 'LangChain Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'A Runnable is a component with a common interface for doing work. It might wrap a simple Python function or an entire chain.',
        leadParagraphs: [
          'invoke handles one input. batch handles a list and returns results in input order. stream lets you consume pieces as they become available. A component that waits for the whole answer may delay streaming. A batch is a collection of separate requests, not a conversation with shared memory.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Example — Search and count at the same time', id: 'lc04-parallel' },
          {
            type: 'table',
            headers: ['Method / Helper', 'What it does', 'When to use it'],
            rows: [
              ['invoke(x)', 'Runs one input synchronously', 'Single request or debug trace'],
              ['batch([x1, x2])', 'Runs independent inputs, preserving order', 'Bulk classification or evals'],
              ['stream(x)', 'Yields pieces as they arrive', 'Chat UI waiting on long replies'],
              ['RunnableLambda', 'Wraps a plain Python function', 'Cleaning, formatting, checks'],
              ['RunnableParallel', 'Fans one input into multiple branches', 'Keep original + cleaned query together'],
            ],
          },
          {
            type: 'p',
            text: 'RunnableLambda wraps a Python function. RunnableParallel sends the same input down different branches and combines the outputs in a dictionary. For a reader’s question you might want a cleaned query for search and the original question for the user interface.',
          },
          {
            type: 'p',
            text: 'The two branches can run independently. If the second step needs the first step’s result, chain them in sequence instead. Compare the variable shapes in the printed outputs before combining larger workflows.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lc04-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — When would you use batch instead of stream?',
            blocks: [
              {
                type: 'p',
                text: 'For 100 independent review classifications, batch is convenient. For a person waiting for one long answer, streaming can display early text. Streaming does not inherently reduce total computation.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Try an input with extra spaces. Observe which branch changes the question and which keeps the original.',
          },
        ],
        code: {
          filename: 'lab04_runnables.py',
          label: 'Lab 04 · Runnable Interface',
          snippet: `from langchain_core.runnables import RunnableLambda, RunnableParallel, RunnablePassthrough
clean = RunnableLambda(lambda s:" ".join(s.lower().split()))
inspect_query = RunnableParallel(original=RunnablePassthrough(), cleaned=clean,
                                 words=RunnableLambda(lambda s:len(s.split())))
print(inspect_query.invoke("  Can I   Renew? "))
print(clean.batch(["  Borrow BOOKS ", "LOST   Card"]))
parts = list(chain.stream(example))
print("First pieces:",parts[:5])
print("Reassembled:", "".join(parts))
assert "".join(parts)==chain.invoke(example)

# Expected Output:
# {'original': '  Can I   Renew? ', 'cleaned': 'can i renew?', 'words': 3}
# ['borrow books', 'lost card']
# First pieces: ['N', 'o', '.', ' ', 'A']
# Reassembled: No. A reservation prevents renewal. [p3]`,
          note: 'Reassembling stream(example) matches invoke(example) character for character.',
        },
        crossLink: {
          label: 'Runnables Interactive Lesson',
          description: 'Trace invoke, batch, and stream visually step by step.',
          lessonId: 'genai-m5-l1-runnables',
        },
      }
    ),
    makeLangChainLab(
      'genai-lc-lab-05-structured-output',
      5,
      'How do we validate structured output?',
      'Lab 05 · Structured Output',
      'Enforce strict Pydantic schemas with PydanticOutputParser and distinguish schema errors, bad page IDs, and wrong claims.',
      {
        sectionLabel: 'LangChain Labs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Structured output uses named fields that a program can inspect. A schema describes the required names, data types and constraints.',
        leadParagraphs: [
          'Suppose the next screen needs a citation button. A paragraph ending “according to the handbook” offers no precise page value. A record with answer and page lets the screen display the answer and link to page 3. A JSON parser reads the data. A Pydantic model can reject missing or invalid fields.',
        ],
        richBlocks: [
          { type: 'h2', text: 'Three different mistakes', id: 'lc05-mistakes' },
          {
            type: 'list',
            variant: 'cards',
            items: [
              'Schema violation — An empty answer or string page ("3") fails Pydantic strict validation.',
              'Unverified citation ID — Citing page 99 passes page > 0, yet fails the supplied-evidence set check ({3}).',
              'Unsupported claim — Returning "Yes" with real page 3 passes both checks; catch it by evaluating meaning against evidence.',
            ],
          },
          {
            type: 'p',
            text: 'The final example deliberately passes a wrong claim through a valid schema. Keep this failure in mind when evaluating generated answers. The lab uses a literal JSON string to isolate parser behaviour from model quality.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lc05-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — Why avoid automatic conversion of “3” into 3 here?',
            blocks: [
              {
                type: 'p',
                text: 'Strict typing helps catch a producer that changed its output contract. A more permissive parser may be useful for user-entered data, provided the conversion is intentional.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Try inserting a fourth response with a missing page. Identify which layer rejects it.',
          },
        ],
        code: {
          filename: 'lab05_structured_output.py',
          label: 'Lab 05 · Pydantic Strict Mode',
          snippet: `from pydantic import BaseModel, Field, ConfigDict
from langchain_core.output_parsers import PydanticOutputParser
from langchain_core.exceptions import OutputParserException

class Reply(BaseModel):
    model_config = ConfigDict(strict=True,extra="forbid")
    answer: str = Field(min_length=1)
    page: int = Field(gt=0)

parse_reply = PydanticOutputParser(pydantic_object=Reply)
for raw in ['{"answer":"No","page":3}', '{"answer":"No","page":"3"}',
            '{"answer":"No","page":99}', '{"answer":"Yes","page":3}']:
    try:
        result = parse_reply.invoke(raw)
        print(result.answer, result.page, "in supplied evidence?",result.page in {3})
    except OutputParserException:
        print("Rejected by schema:",raw)

# Expected Output:
# No 3 in supplied evidence? True
# Rejected by schema: {"answer":"No","page":"3"}
# No 99 in supplied evidence? False
# Yes 3 in supplied evidence? True`,
          note: 'A valid JSON schema guarantees shape, never factual truth — notice {"answer":"Yes","page":3} passes both checks!',
        },
        crossLink: {
          label: 'Pydantic State Schemas',
          description: 'Compare TypedDict vs strict Pydantic validation inside LangGraph.',
          lessonId: 'm2-l2-pydantic',
        },
      }
    ),
    makeLangChainLab(
      'genai-lc-lab-06-retriever-chain',
      6,
      'How do I connect a retriever to a chain?',
      'Lab 06 · Retriever Chain',
      'Wrap handbook lookup in BaseRetriever to preserve Document metadata, format [pN] blocks, and feed them into ChatPromptTemplate.',
      {
        sectionLabel: 'LangChain Labs',
        difficulty: 'Intermediate',
        readTime: '4 min read',
        definition:
          'A retriever accepts a query and returns relevant Document objects. Each object can carry passage text and metadata such as a page number.',
        leadParagraphs: [
          'In the Advanced RAG Labs you used BM25 and vector search. Here a tiny keyword retriever keeps the search behaviour easy to inspect. It recognises words like renew and reserved. To improve it, replace only the search function and keep the same Document output.',
        ],
        richBlocks: [
          {
            type: 'flow',
            steps: ['Question', 'Retrieve documents', 'Format pages', 'Build prompt'],
            details: [
              'Receives the raw user question string.',
              'HandbookRetriever returns Document objects keeping page and id metadata.',
              'format_docs formats each match as [pN] text (or “No evidence”).',
              'RunnableParallel passes both question and evidence into ChatPromptTemplate.',
            ],
          },
          {
            type: 'p',
            text: 'Use RunnableParallel to preserve the question while another branch retrieves and formats the evidence. Passing the resulting dictionary into the template fills its two slots. At this point we inspect the actual prompt instead of trusting the fixed model from Lab 03.',
          },
          { type: 'h2', text: 'Watch for unsupported questions', id: 'lc06-unsupported' },
          {
            type: 'p',
            text: '“Library parking price?” fooled the earlier simple word-overlap baseline. The rule below avoids using library alone as a trigger. It still fails on unfamiliar phrases and ambiguous multi-topic questions. For instance, “renew a library card” is different from renewing a book.',
          },
          { type: 'h2', text: 'Interview Q&A', id: 'lc06-interview' },
          {
            type: 'details',
            summary: 'Interview challenge — What is the advantage of retaining Document metadata?',
            blocks: [
              {
                type: 'p',
                text: 'The application can show citations, filter by edition and inspect retrieved IDs before generating a reply. Converting everything to plain text too early loses that structure.',
              },
            ],
          },
          {
            type: 'p',
            text: 'Demo challenge — Experiment: Replace one keyword and compare the prompt. This is an inspectable teaching retriever, not a learned search model.',
          },
        ],
        code: {
          filename: 'lab06_retriever_chain.py',
          label: 'Lab 06 · BaseRetriever → Chain',
          snippet: `import re
from langchain_core.documents import Document
from langchain_core.retrievers import BaseRetriever

keywords = {"renew":{"renew","renewal","reserved"}, "hours":{"open","opens","hours"},
            "loans":{"borrow","loan","days"}, "pass":{"card","badge"},
            "desk":{"floor","desk"}, "code":{"bk-203"}}

class HandbookRetriever(BaseRetriever):
    def _get_relevant_documents(self, query: str, *, run_manager):
        words = set(re.findall(r"[a-z0-9-]+",query.lower()))
        return [Document(page_content=rules[k][1],metadata={"id":k,"page":rules[k][0]})
                for k,v in keywords.items() if v & words]

retriever = HandbookRetriever()
def format_docs(found):
    return "\\n".join(f"[p{d.metadata['page']}] {d.page_content}" for d in found) or "No evidence"

prepare = RunnableParallel(question=RunnablePassthrough(),
                           evidence=retriever | RunnableLambda(format_docs))
for q in ["Can I renew a reserved book?", "Library parking price?"]:
    print((prepare | template).invoke(q).to_messages()[-1].content)

# Expected Output:
# Evidence: [p3] You can renew a book once unless another reader has reserved it.
# Question: Can I renew a reserved book?
# Evidence: No evidence
# Question: Library parking price?`,
          note: 'Continue directly to Labs 07–12 in the Agentic AI track to turn this retriever into a stateful LangGraph workflow.',
        },
        crossLink: {
          label: 'Interactive RAG Playground',
          description: 'Walk through splitting, embedding, search, and grounded context live.',
          lessonId: 'genai-m4-l1-rag-flow',
        },
      }
    ),
  ],
};
