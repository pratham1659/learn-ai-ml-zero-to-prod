import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';
import { ftDataPitfallsModule, ftOpenSourceServingModule } from './blog_data_serving';
import { ftDecisionMemoryModule } from './decision_memory_guide';
import { ftHuggingFaceLabsModule } from './huggingface_labs';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeFtLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'ft-training-alignment',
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

export const FINE_TUNING_MODULES: Module[] = [
  {
    id: 'ft-training-alignment',
    order: 1,
    title: 'Training, Fine-Tuning & Alignment',
    shortTitle: 'Training & Alignment',
    description:
      'From pretraining, loss, and perplexity to instruction tuning, SFT, RLHF, DPO, LoRA/QLoRA, and deciding when to choose fine-tuning vs RAG.',
    tone: 'lavender',
    lessons: [
      makeFtLesson(
        'ft-pretraining',
        1,
        'What is language model pretraining?',
        'Pretraining',
        'Large-scale next-token optimization that produces a general base model.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '2 min read',
          leadParagraphs: [
            'Pretraining is the initial large-scale optimization stage in which a model learns general patterns from data. Autoregressive LLMs commonly learn by predicting the next token across many sequences.',
          ],
          diagram: {
            caption: 'Repeat over many batches; the learned result is a base model, not yet necessarily an instruction-following assistant.',
            steps: [
              { id: 'corpus', label: 'Training corpus', sublabel: 'raw text & code', detail: 'Massive curated dataset covering language, docs, and structured text.', tone: 'stone' },
              { id: 'batch', label: 'Tokenize + batch', sublabel: 'fixed windows', detail: 'Converts sequences into token IDs packed into GPU batches.', tone: 'sky' },
              { id: 'pred', label: 'Predict next token', sublabel: 'causal loss', detail: 'Scores probability for every true next token in parallel under masking.', tone: 'amber' },
              { id: 'upd', label: 'Update weights', sublabel: 'backprop + AdamW', detail: 'Adjusts billions of parameters to reduce average prediction error.', tone: 'lavender' },
            ],
            loopBack: { fromIndex: 3, toIndex: 0, label: 'repeat over many batches' },
          },
          bodyParagraphs: [
            'This process develops representations of language, structure, and statistical associations. Pretraining generally requires significant computation and carefully processed datasets. It creates a base model, which often needs further tuning to reliably follow user instructions.',
          ],
        }
      ),
      makeFtLesson(
        'ft-loss-function',
        2,
        'What is a loss function in an LLM?',
        'Loss Function',
        'Cross-entropy penalizes low probability assigned to the true next token and guides parameter updates.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '2 min read',
          leadParagraphs: [
            'A loss function measures the difference between a model’s predictions and desired targets. For next-token language modeling, cross-entropy penalizes low predicted probability assigned to the actual next token.',
          ],
          widget: 'loss-perplexity',
          callout: {
            kind: 'worked',
            title: 'Cross-entropy example',
            body: 'If the true next token receives probability 0.8, its negative log probability is about 0.223. At probability 0.1, the loss is about 2.303. Assigning greater probability to the correct target produces lower cross-entropy.',
          },
          bodyParagraphs: [
            'Gradients of this loss guide parameter updates during training. Lower loss indicates better fit to the evaluated objective, but it does not automatically imply factual accuracy, safety, or strong performance on every downstream task.',
          ],
        }
      ),
      makeFtLesson(
        'ft-perplexity',
        3,
        'What is perplexity?',
        'Perplexity',
        'Exponential of average negative log-likelihood per token—measuring model uncertainty on observed sequences.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '2 min read',
          leadParagraphs: [
            'Perplexity is the exponential of average negative log-likelihood per token when calculated using natural logarithms. It describes how uncertain a language model is about observed tokens; lower values indicate better prediction on the evaluated dataset.',
          ],
          widget: 'loss-perplexity',
          callout: {
            kind: 'worked',
            title: 'From token loss to perplexity',
            body: 'For a sequence with average token loss ln(4), perplexity is exp(ln(4)) = 4. This is an effective uncertainty measure, not a count of actual candidate tokens. Compare only under compatible tokenization and evaluation conditions.',
          },
          bodyParagraphs: [
            'Comparisons require compatible tokenization and evaluation conditions. A model with lower perplexity can still be worse at following instructions or performing a specialized application task.',
          ],
        }
      ),
      makeFtLesson(
        'ft-instruction-tuning',
        4,
        'What is instruction tuning?',
        'Instruction Tuning',
        'Adapt a pretrained base model on instruction–response pairs so it follows task behavior and formatting.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '2 min read',
          leadParagraphs: [
            'Instruction tuning trains a pretrained model on examples pairing task instructions with desired responses.',
          ],
          table: {
            headers: ['Stage', 'Typical input', 'Learning target'],
            rows: [
              ['Pretraining', 'Large token sequences', 'Predict tokens'],
              ['Instruction tuning', 'User instruction plus desired response', 'Follow task behavior and format'],
              ['Evaluation', 'Held-out tasks including edge cases', 'Verify useful, reliable generalization'],
            ],
          },
          diagram: {
            caption: 'Each stage builds on the previous checkpoint with a narrower, more aligned objective.',
            steps: [
              { id: 'pt', label: 'Base model', sublabel: 'pretraining', detail: 'Broad language knowledge without strong task-following habits.', tone: 'stone' },
              { id: 'it', label: 'Instruction tuning', sublabel: '(prompt, answer)', detail: 'Teaches assistant format, refusals, and multi-task instruction compliance.', tone: 'sky' },
              { id: 'ev', label: 'Held-out eval', sublabel: 'edge cases', detail: 'Verifies generalization beyond memorized prompt templates.', tone: 'sage' },
            ],
          },
          bodyParagraphs: [
            'Instruction tuning improves usability but does not inherently provide fresh factual knowledge or guarantee reliable reasoning outside the types of examples encountered during training.',
          ],
        }
      ),
      makeFtLesson(
        'ft-sft',
        5,
        'What is supervised fine-tuning (SFT)?',
        'Supervised Fine-Tuning',
        'Update a pretrained model on labeled input–output pairs to teach style, format, and domain behavior.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '2 min read',
          leadParagraphs: [
            'Supervised fine-tuning updates a pretrained model using labeled examples of desired outputs. For a customer support model, the dataset might contain questions paired with approved responses.',
          ],
          diagram: {
            caption: 'Consistent high-quality labels matter more than raw dataset volume.',
            steps: [
              { id: 'pairs', label: 'Labeled pairs', sublabel: 'input -> target', detail: 'Curated examples matching exact domain phrasing and output structure.', tone: 'stone' },
              { id: 'train', label: 'SFT updates', sublabel: 'token loss on target', detail: 'Rewards generating approved target tokens conditioned on the input prompt.', tone: 'sky' },
              { id: 'check', label: 'Held-out test', sublabel: 'generalization', detail: 'Checks for overfitting or narrowing on unseen requests.', tone: 'lavender' },
            ],
          },
          callout: {
            kind: 'example',
            title: 'Training record example',
            body: 'Input: “Extract the invoice total.” Target: a validated JSON record such as {"total": 825, "currency": "INR"}. Many representative labeled records teach the expected response behavior; a held-out test checks generalization.',
          },
          bodyParagraphs: [
            'The training objective rewards generating those target responses given their inputs. SFT is useful for task behavior, style, and formatting. It requires representative data and validation because narrow or low-quality examples may reduce generalization.',
          ],
        }
      ),
      makeFtLesson(
        'ft-rlhf',
        6,
        'What is RLHF?',
        'RLHF',
        'Align model outputs toward human preferences using ranked outputs, a reward model, and constrained RL updates.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '2 min read',
          leadParagraphs: [
            'Reinforcement learning from human feedback aligns a model toward human preferences, commonly by collecting ranked responses, training a reward model, and optimizing the language model against that reward while controlling excessive drift. It can encourage helpfulness and desirable behavior.',
          ],
          diagram: {
            caption: 'This is a common RLHF pipeline, not the only possible implementation. Reward and safety evaluation should remain separate.',
            steps: [
              { id: 'rank', label: 'Ranked responses', sublabel: 'human preferences', detail: 'Labelers compare candidate answers and rank helpfulness and safety.', tone: 'stone' },
              { id: 'rm', label: 'Reward model', sublabel: 'score proxy', detail: 'Learns to predict scalar preference scores for candidate completions.', tone: 'amber' },
              { id: 'rl', label: 'Policy optimization', sublabel: 'KL drift guard', detail: 'Updates the LLM to maximize reward while staying close to the reference model.', tone: 'sky' },
              { id: 'eval', label: 'Separate eval', sublabel: 'safety & quality', detail: 'Tests independently to catch reward hacking or subtle preference bias.', tone: 'lavender' },
            ],
          },
          bodyParagraphs: [
            'Human preferences are imperfect proxies for quality, so the resulting model may exploit weaknesses in the reward or learn undesirable biases unless carefully evaluated.',
          ],
        }
      ),
      makeFtLesson(
        'ft-dpo',
        7,
        'What is DPO?',
        'DPO',
        'Optimize preferred vs rejected response pairs directly against a reference model without a separate reward model.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '2 min read',
          leadParagraphs: [
            'Direct Preference Optimization uses preferred and rejected response pairs to optimize a policy relative to a reference model without explicitly training a separate reward model and running a conventional reinforcement learning loop.',
          ],
          table: {
            headers: ['Aspect', 'Conventional RLHF', 'DPO'],
            rows: [
              ['Preference data', 'Ranked or paired responses', 'Preferred/rejected pairs'],
              ['Optimization', 'Often reward model plus RL policy training', 'Direct preference objective against reference'],
              ['Trade-off', 'More components and reward design', 'Simpler loop, still sensitive to dataset quality'],
            ],
          },
          diagram: {
            caption: 'DPO folds reward modeling and policy optimization into one supervised-style objective.',
            steps: [
              { id: 'pairs', label: 'Chosen / Rejected', sublabel: 'paired dataset', detail: 'Each prompt pairs a preferred response with a dispreferred one.', tone: 'stone' },
              { id: 'ref', label: 'Reference policy', sublabel: 'frozen anchor', detail: 'Prevents the tuned model from drifting too far from fluent behavior.', tone: 'sky' },
              { id: 'loss', label: 'Direct DPO loss', sublabel: 'increase margin', detail: 'Raises likelihood of chosen answers relative to rejected ones.', tone: 'lavender' },
            ],
          },
          bodyParagraphs: [
            'Preference alignment still needs independent safety and task evaluations.',
          ],
        }
      ),
      makeFtLesson(
        'ft-lora',
        8,
        'What is LoRA?',
        'LoRA',
        'Freeze existing weights and learn compact low-rank adapter matrices B and A to cut training memory.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '3 min read',
          leadParagraphs: [
            'Low-Rank Adaptation freezes existing model weights and learns small trainable low-rank updates for selected weight matrices. Instead of storing a fully fine-tuned copy of the model, applications can often store relatively compact adapters.',
          ],
          widget: 'lora-rank',
          callout: {
            kind: 'note',
            title: 'Low-rank update equation',
            body: 'The effective weight is W + sBA, where s is a scaling factor. The update has rank at most r.',
          },
          bodyParagraphs: [
            'This reduces trainable parameter count and optimizer memory. LoRA works well for many adaptations, but the rank, targeted layers, dataset, and base model influence the final performance.',
          ],
        }
      ),
      makeFtLesson(
        'ft-qlora',
        9,
        'What is QLoRA?',
        'QLoRA',
        'Pair a quantized frozen base model with higher-precision trainable low-rank adapters.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '2 min read',
          leadParagraphs: [
            'QLoRA combines a quantized frozen base model with trainable low-rank adapters, typically performing relevant computations at a higher precision than the stored base weights.',
          ],
          widget: 'lora-rank',
          table: {
            headers: ['Technique', 'LoRA', 'QLoRA'],
            rows: [
              ['Base weights', 'Frozen, commonly higher precision', 'Frozen and quantized'],
              ['Trainable part', 'Low-rank adapters', 'Low-rank adapters'],
              ['Benefit', 'Fewer trainable parameters', 'Lower base-weight memory during tuning'],
            ],
          },
          bodyParagraphs: [
            'Quantization settings and hardware support affect training speed, numerical behavior, and achievable quality.',
          ],
        }
      ),
      makeFtLesson(
        'ft-vs-rag',
        10,
        'When should you choose fine-tuning over RAG?',
        'Fine-Tuning vs RAG',
        'Use RAG for changing, citable facts and fine-tuning for persistent behavior, tone, or format patterns.',
        {
          sectionLabel: 'Training & Alignment',
          difficulty: 'Intermediate',
          readTime: '2 min read',
          leadParagraphs: [
            'Choose fine-tuning for persistent behavioral changes such as specialized output formats, domain phrasing, or repeated task patterns that prompting alone cannot reliably achieve.',
          ],
          table: {
            headers: ['Requirement', 'Prefer RAG', 'Prefer fine-tuning'],
            rows: [
              ['Changing product policies', 'Retrieve latest policy text', 'Not reliable for frequent updates'],
              ['Consistent output format', 'Prompt with retrieved context if needed', 'Optimize repeated behavioral patterns'],
              ['Traceable facts', 'Return source references', 'Weights do not provide direct citations'],
            ],
          },
          diagram: {
            caption: 'Many production systems combine both—fine-tuning for format/behavior while retrieving fresh evidence via RAG.',
            steps: [
              { id: 'q', label: 'Evaluate gap', sublabel: 'facts vs behavior', detail: 'Diagnose whether errors come from missing knowledge or inconsistent formatting.', tone: 'stone' },
              { id: 'rag', label: 'Fresh facts → RAG', sublabel: 'index updates', detail: 'External documents stay current, versioned, and citable.', tone: 'sky' },
              { id: 'ft', label: 'Style/format → FT', sublabel: 'weight adaptation', detail: 'Bakes repeated structured behavior directly into compact adapters.', tone: 'amber' },
              { id: 'hyb', label: 'Combine if proven', sublabel: 'measure delta', detail: 'Adopt both only after verifying quality gains justify operational cost.', tone: 'lavender' },
            ],
          },
          bodyParagraphs: [
            'Many production systems combine both after evaluating the costs and measurable benefits.',
          ],
        }
      ),
    ],
  },
  ftDataPitfallsModule,
  ftOpenSourceServingModule,
  ftDecisionMemoryModule,
  ftHuggingFaceLabsModule,
];
