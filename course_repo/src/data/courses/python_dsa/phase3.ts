import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'pattern.py', snippet: '' };

function makeDsa3Lesson(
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
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const PYTHON_DSA_PHASE3_MODULES: Module[] = [
  {
    id: 'pydsa-trees-graphs',
    order: 7,
    title: 'Trees & Graphs',
    shortTitle: 'Trees & Graphs',
    description: 'Master DFS, BFS, Union Find (Disjoint Sets), and Topological Sort (Kahn’s algorithm) with 40 curated practice problems.',
    tone: 'lavender',
    lessons: [
      makeDsa3Lesson('pydsa-trees-graphs', 'dsa-dfs', 1, 'Depth First Search (DFS)', 'Depth First Search', 'Explore one branch or connected component completely before backtracking to the next.', {
        sectionLabel: 'Trees & Graphs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'Use it to explore connected components, tree paths, or graph structures deeply.',
        ],
        widget: 'bfs-dfs-traversal',
        checklist: [
          { label: 'Recognition clues', body: 'tree traversal, connected components, path existence, island problems, recursive exploration.' },
          { label: 'Core idea', body: 'Fully explore one branch/component before moving to the next. Track a visited set on graphs to avoid infinite cycles.' },
        ],
        practiceLinks: [
          { num: '01', title: '200. Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/' },
          { num: '02', title: '695. Max Area of Island', url: 'https://leetcode.com/problems/max-area-of-island/' },
          { num: '03', title: '98. Validate Binary Search Tree', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
          { num: '04', title: '104. Maximum Depth of Binary Tree', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
          { num: '05', title: '543. Diameter of Binary Tree', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
          { num: '06', title: '133. Clone Graph', url: 'https://leetcode.com/problems/clone-graph/' },
          { num: '07', title: '112. Path Sum', url: 'https://leetcode.com/problems/path-sum/' },
          { num: '08', title: '236. Lowest Common Ancestor of a Binary Tree', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' },
          { num: '09', title: '199. Binary Tree Right Side View', url: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
          { num: '10', title: '417. Pacific Atlantic Water Flow', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' },
        ],
      }),
      makeDsa3Lesson('pydsa-trees-graphs', 'dsa-bfs', 2, 'Breadth First Search (BFS)', 'Breadth First Search', 'Use a FIFO queue (collections.deque) to traverse level by level and find shortest unweighted paths.', {
        sectionLabel: 'Trees & Graphs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'Use it when you need level-order traversal or the shortest path in an unweighted graph.',
        ],
        widget: 'bfs-dfs-traversal',
        checklist: [
          { label: 'Recognition clues', body: 'shortest path, level by level, minimum steps, nearest node, tree levels.' },
          { label: 'Core idea', body: 'Process nodes level by level; the first time you reach a state is its minimum number of edges/steps.' },
        ],
        practiceLinks: [
          { num: '01', title: '102. Binary Tree Level Order Traversal', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
          { num: '02', title: '103. Binary Tree Zigzag Level Order Traversal', url: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/' },
          { num: '03', title: '111. Minimum Depth of Binary Tree', url: 'https://leetcode.com/problems/minimum-depth-of-binary-tree/' },
          { num: '04', title: '127. Word Ladder', url: 'https://leetcode.com/problems/word-ladder/' },
          { num: '05', title: '994. Rotting Oranges', url: 'https://leetcode.com/problems/rotting-oranges/' },
          { num: '06', title: '1091. Shortest Path in Binary Matrix', url: 'https://leetcode.com/problems/shortest-path-in-binary-matrix/' },
          { num: '07', title: '752. Open the Lock', url: 'https://leetcode.com/problems/open-the-lock/' },
          { num: '08', title: '542. 01 Matrix', url: 'https://leetcode.com/problems/01-matrix/' },
          { num: '09', title: '1162. As Far from Land as Possible', url: 'https://leetcode.com/problems/as-far-from-land-as-possible/' },
          { num: '10', title: '863. All Nodes Distance K in Binary Tree', url: 'https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Python Docs — collections.deque', url: 'https://docs.python.org/3/library/collections.html#collections.deque' },
        ],
      }),
      makeDsa3Lesson('pydsa-trees-graphs', 'dsa-union-find', 3, 'Union Find (Disjoint Set)', 'Union Find', 'Merge connected components and detect cycles in undirected graphs in near-O(1) amortized time.', {
        sectionLabel: 'Trees & Graphs',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Use it when the problem is about connectivity and merging groups.',
        ],
        diagram: {
          caption: 'Combine path compression in find() with union-by-rank for nearly constant-time operations.',
          steps: [
            { id: 'init', label: 'Init parents', sublabel: 'parent[i] = i', detail: 'Every node starts as its own single-element component.', tone: 'stone' },
            { id: 'fnd', label: 'find(x)', sublabel: 'path compression', detail: 'Flattens parent pointers directly toward the root representative.', tone: 'sky' },
            { id: 'uni', label: 'union(a, b)', sublabel: 'merge roots', detail: 'Links smaller tree under larger; same root means an edge forms a cycle.', tone: 'lavender' },
          ],
        },
        checklist: [
          { label: 'Recognition clues', body: 'connected components, union, find parent, dynamic connectivity, cycle in undirected graph.' },
          { label: 'Core idea', body: 'Maintain a parent for each component; union merges components and find identifies their representative.' },
        ],
        practiceLinks: [
          { num: '01', title: '547. Number of Provinces', url: 'https://leetcode.com/problems/number-of-provinces/' },
          { num: '02', title: '721. Accounts Merge', url: 'https://leetcode.com/problems/accounts-merge/' },
          { num: '03', title: '684. Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/' },
          { num: '04', title: '200. Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/' },
          { num: '05', title: '261. Graph Valid Tree', url: 'https://leetcode.com/problems/graph-valid-tree/' },
          { num: '06', title: '990. Satisfiability of Equality Equations', url: 'https://leetcode.com/problems/satisfiability-of-equality-equations/' },
          { num: '07', title: '1319. Operations to Make Network Connected', url: 'https://leetcode.com/problems/number-of-operations-to-make-network-connected/' },
          { num: '08', title: '1579. Remove Max Edges (Fully Traversable)', url: 'https://leetcode.com/problems/remove-max-number-of-edges-to-keep-graph-fully-traversable/' },
          { num: '09', title: '1584. Min Cost to Connect All Points', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/' },
          { num: '10', title: '952. Largest Component Size by Common Factor', url: 'https://leetcode.com/problems/largest-component-size-by-common-factor/' },
        ],
      }),
      makeDsa3Lesson('pydsa-trees-graphs', 'dsa-topo-sort', 4, 'Topological Sort', 'Topological Sort', 'Order dependent tasks in a DAG using indegrees (Kahn’s BFS) or DFS cycle detection.', {
        sectionLabel: 'Trees & Graphs',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Use it when tasks have prerequisites or dependencies that determine a valid order.',
        ],
        diagram: {
          caption: 'If output count is smaller than total nodes, the graph contains a dependency cycle.',
          steps: [
            { id: 'ind', label: 'Compute indegrees', sublabel: 'prereq counts', detail: 'Counts incoming prerequisite edges for every task node.', tone: 'stone' },
            { id: 'q', label: 'Seed 0-indegree', sublabel: 'ready queue', detail: 'Pushes tasks with zero unmet prerequisites into a deque.', tone: 'sky' },
            { id: 'pop', label: 'Pop & decrement', sublabel: 'emit order', detail: 'Marks node done and lowers neighbors’ indegree; enqueue new zeros.', tone: 'sage' },
          ],
          loopBack: { fromIndex: 2, toIndex: 1, label: 'until queue empty' },
        },
        checklist: [
          { label: 'Recognition clues', body: 'prerequisites, dependency order, schedule tasks, directed acyclic graph, build order.' },
          { label: 'Core idea', body: 'Use indegrees (Kahn’s BFS) or DFS cycle detection to produce a valid dependency order.' },
        ],
        practiceLinks: [
          { num: '01', title: '207. Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
          { num: '02', title: '210. Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' },
          { num: '03', title: '269. Alien Dictionary', url: 'https://leetcode.com/problems/alien-dictionary/' },
          { num: '04', title: '802. Find Eventual Safe States', url: 'https://leetcode.com/problems/find-eventual-safe-states/' },
          { num: '05', title: '1203. Sort Items by Groups Respecting Dependencies', url: 'https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/' },
          { num: '06', title: '310. Minimum Height Trees', url: 'https://leetcode.com/problems/minimum-height-trees/' },
          { num: '07', title: '444. Sequence Reconstruction', url: 'https://leetcode.com/problems/sequence-reconstruction/' },
          { num: '08', title: '2050. Parallel Courses III', url: 'https://leetcode.com/problems/parallel-courses-iii/' },
          { num: '09', title: '1857. Largest Color Value in a Directed Graph', url: 'https://leetcode.com/problems/largest-color-value-in-a-directed-graph/' },
          { num: '10', title: '2115. Find All Possible Recipes', url: 'https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/' },
        ],
      }),
    ],
  },
  {
    id: 'pydsa-async-git',
    order: 8,
    title: 'Python Async & Git Workflow',
    shortTitle: 'Python Async & Git',
    description: 'Essential engineering foundations for AI apps: non-blocking asyncio concurrency and clean Git branching workflows.',
    tone: 'mint',
    lessons: [
      makeDsa3Lesson('pydsa-async-git', 'py-asyncio', 1, 'Python Async & asyncio', 'Python Async', 'Overlap I/O-bound API and LLM calls concurrently using async/await and asyncio.gather() without blocking.', {
        sectionLabel: 'AI Engineering Basics',
        difficulty: 'Beginner',
        readTime: '2 min read',
        leadParagraphs: [
          'Think of making breakfast: boil water while toasting bread instead of staring silently at the kettle before starting the toaster. asyncio gives Python the exact same efficiency for network I/O.',
        ],
        table: {
          headers: ['Pattern', 'Behavior', 'Use For'],
          rows: [
            ['await asyncio.sleep()', 'Yields control non-blockingly', 'Never use time.sleep() inside async defs'],
            ['asyncio.gather()', 'Runs coroutines in parallel', 'Parallel RAG searches, batch LLM calls'],
            ['asyncio.as_completed()', 'Streams results as each finishes', 'Showing fastest tool/LLM results first'],
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'Python Docs — asyncio', url: 'https://docs.python.org/3/library/asyncio.html' },
        ],
      }),
      makeDsa3Lesson('pydsa-async-git', 'py-git-workflow', 2, 'Git Basics & Branch Workflow', 'Git Workflow', 'Keep work isolated in feature branches, review clean diffs, commit focused changes, and merge cleanly via PRs.', {
        sectionLabel: 'AI Engineering Basics',
        difficulty: 'Beginner',
        readTime: '2 min read',
        leadParagraphs: [
          'Git acts like save-point snapshots for code—letting you experiment safely on branches, compare exact line diffs, and roll back mistakes cleanly.',
        ],
        diagram: {
          caption: 'Never commit .env secrets, venvs, or temporary raw datasets—keep them in root .gitignore.',
          steps: [
            { id: 'br', label: 'Branch off main', sublabel: 'git checkout -b', detail: 'Isolates each feature or fix cleanly from stable main.', tone: 'stone' },
            { id: 'st', label: 'Stage & commit', sublabel: 'git add / commit', detail: 'Groups related edits with a clear imperative summary.', tone: 'sky' },
            { id: 'pr', label: 'Push & open PR', sublabel: 'review diff', detail: 'Verifies tests/builds and keeps history clean via merge.', tone: 'sage' },
          ],
        },
        docLinks: [
          { source: 'Reference', label: 'Pro Git Book (Official)', url: 'https://git-scm.com/book/en/v2' },
          { source: 'Reference', label: 'GitHub Docs — Pull Requests', url: 'https://docs.github.com/en/pull-requests' },
        ],
      }),
    ],
  },
];
