import type { BlogLessonData } from './blog';
import type { DocLink, RagPlaygroundStageData } from './rag';
import type { SqlStageData } from './sql';
import type { TokenizerPlaygroundStageData } from './tokenizer';
import type { TransformerStageData } from './transformer';

export type NodeTone =
  | 'sage'
  | 'lavender'
  | 'sky'
  | 'amber'
  | 'coral'
  | 'mint'
  | 'stone'
  | 'accent';

export type NodeKind = 'terminal' | 'node' | 'router' | 'tool' | 'human' | 'store' | 'subgraph';

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tone: NodeTone;
  kind?: NodeKind;
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  /** Optional quadratic/cubic control offset to curve parallel or loop edges */
  curve?: number;
  /** For self-loops or loop-back routing below/above */
  route?: 'auto' | 'loop-top' | 'loop-bottom' | 'elbow-h' | 'elbow-v';
  /** Custom label shift */
  labelOffsetX?: number;
  labelOffsetY?: number;
}

export interface DiagramPacket {
  edgeId: string;
  label: string;
  tone?: NodeTone;
}

export interface DiagramStep {
  title: string;
  caption: string;
  activeNodes: string[];
  visitedNodes?: string[];
  activeEdges?: string[];
  pausedNode?: string;
  packet?: DiagramPacket;
  /** Optional parallel packets shown together */
  packets?: DiagramPacket[];
  /** Snapshot of the LangGraph State at this step */
  state: Record<string, unknown>;
  /** Top-level keys added or updated at this step */
  changedKeys?: string[];
  /** Optional small badge shown in the top-right of the stage */
  badge?: string;
}

export interface ComparisonTable {
  headers: string[];
  rows: string[][];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LabEnvVar {
  key: string;
  placeholder: string;
  hint: string;
}

export interface LabCell {
  id: string;
  title: string;
  explanation: string;
  code: string;
}

export interface LessonLab {
  title: string;
  description: string;
  filename: string;
  uvPackages: string[];
  envVars: LabEnvVar[];
  cells: LabCell[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  shortTitle: string;
  duration: string;
  tagline: string;
  analogy: {
    title: string;
    body: string;
  };
  introNotes?: {
    title: string;
    subtitle: string;
    bullets: { label: string; body: string }[];
    note?: string;
  };
  keyTakeaways: string[];
  /** SVG diagram coordinate space (default 760x360) */
  viewBox?: [number, number];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  steps: DiagramStep[];
  code: {
    filename: string;
    snippet: string;
    note?: string;
  };
  comparison?: ComparisonTable;
  quiz: QuizQuestion;
  lab?: LessonLab;
  sqlLab?: SqlStageData;
  transformerLab?: TransformerStageData;
  ragPlayground?: RagPlaygroundStageData;
  tokenizerPlayground?: TokenizerPlaygroundStageData;
  preprocessingPlayground?: { initialTab: 'cleaning' | 'chunking' };
  blogDoc?: BlogLessonData;
  docLinks?: DocLink[];
  sourceRef?: string;
}

export interface Module {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  tone: NodeTone;
  lessons: Lesson[];
}

export type CourseStatus = 'live' | 'coming-soon';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Final';

export interface PlannedSectionGroup {
  id: string;
  title: string;
  subtopics: string[];
}

export interface Course {
  id: string;
  order: number;
  folderName: string;
  title: string;
  shortTitle: string;
  description: string;
  tone: NodeTone;
  status: CourseStatus;
  difficulty: DifficultyLevel;
  version: string;
  /** Shown on coming-soon cards so users see the upcoming folder sections */
  plannedSections?: string[];
  /** Grouped subtopics from course roadmap (viewable in Syllabus modal & Course Overview) */
  plannedSyllabus?: PlannedSectionGroup[];
  modules: Module[];
}
