import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'pandas_demo.py', snippet: '' };
const PD_DOCS = 'https://pandas.pydata.org/docs/user_guide/10min.html';

function makePdLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'ds-pandas',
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
    code: blogDoc.codeExamples?.[0] ?? blogDoc.code ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const DS_PANDAS_MODULE: Module = {
  id: 'ds-pandas',
  order: 3,
  title: 'Pandas Series & DataFrames',
  shortTitle: 'Pandas',
  description:
    'Work comfortably with real labeled tabular data in Python using Pandas: Series and DataFrames, loc vs iloc indexing, filtering, missing-value cleanup, category optimization, sorting, and analytics queries.',
  tone: 'sage',
  lessons: [
    makePdLesson(
      'ds-pandas-series-basics',
      1,
      'Pandas Series: Labeled 1D Data, Attributes, Indexing & Copies',
      'Series & Indexing',
      'Move from raw NumPy arrays to labeled 1D Series: lists/dicts/read_csv, attributes (.size/.dtype/.is_unique/.index/.values), negative-index gotcha, and safe .copy().',
      {
        sectionLabel: 'Pandas',
        notebookPath: '02_DataScience/04_PandasPython/04_pandas_series.ipynb',
        difficulty: 'Beginner',
        readTime: '4 min read',
        leadParagraphs: [
          'Think of a NumPy array as a numbered list of locker values; a Pandas Series adds custom sticky-note labels (an Index) to every locker — letting you look up data by name ("kohli", "api_latency") instead of memorizing integer positions.',
        ],
        callout: {
          kind: 'warning',
          title: 'The Negative Indexing Trap on Series',
          body: 'On a Series with integer index [0, 1, 2, ...], s[-1] raises KeyError because Pandas treats -1 as a label lookup, NOT the last position! Always use s.iloc[-1] for positional access.',
        },
        table: {
          headers: ['Attribute / Method', 'Returns', 'Why You Check It'],
          rows: [
            ['s.size / s.dtype / s.name', 'Length, type, label', 'Quick schema sanity check'],
            ['s.is_unique', 'bool', 'Verifies no duplicate keys before joining'],
            ['s.index / s.values', 'Index / NumPy array', 'Access labels or raw C-backed buffer'],
            ['s.head() / s.tail() / s.sample()', 'Preview slices', 'Inspect top, bottom, or random rows'],
            ['s.copy()', 'Independent copy', 'Avoid mutating slices via shared views'],
          ],
        },
        codeExamples: [
          {
            filename: 'pandas_series_basics.py',
            label: 'Create, Inspect, Index & Copy',
            snippet: `import pandas as pd

if __name__ == "__main__":
    # From list with custom index + explicit dtype & name
    latencies = pd.Series([120, 95, 210, 145], index=["auth", "cache", "rag", "search"], dtype="float32", name="p95_ms")
    print(latencies)
    print(f"size={latencies.size}, dtype={latencies.dtype}, unique={latencies.is_unique}")

    # From dict (passing index= reorders or picks keys; missing keys become NaN)
    raw = {"py": 95, "sql": 88, "docker": 76}
    skills = pd.Series(raw, index=["sql", "py", "k8s"])
    print("\\nFrom dict (reordered):\\n", skills)

    # Safe positional access vs label access
    print("\\nBy position iloc[-1]:", latencies.iloc[-1])
    print("By label loc['rag']: ", latencies.loc["rag"])
    print("Fancy labels:        ", latencies.loc[["auth", "cache"]].to_dict())

    # Always .copy() before editing a slice
    sub = latencies.iloc[:2].copy()
    sub.iloc[0] = 999
    print("Original auth untouched:", latencies.loc["auth"])`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: '10 Minutes to Pandas', url: PD_DOCS },
        ],
      }
    ),

    makePdLesson(
      'ds-pandas-series-methods',
      2,
      'Series Math, Boolean Masks & Essential Cleanup Methods',
      'Series Methods & Masks',
      'Aggregate with describe/value_counts/sort_values, filter via compound boolean masks, and clean messy series with between, clip, drop_duplicates, fillna, isin, and apply.',
      {
        sectionLabel: 'Pandas',
        notebookPaths: [{ label: 'Series Guide', path: '02_DataScience/04_PandasPython/04_pandas_series.ipynb' }, { label: 'Series Tasks', path: '02_DataScience/04_PandasPython/Task_04_Pandas_intro.ipynb' }],
        difficulty: 'Beginner–Intermediate',
        readTime: '4 min read',
        leadParagraphs: [
          'Pandas inherits vectorized broadcasting from NumPy and adds rich cleanup verbs so you can audit missing values, cap extremes, count frequencies, and filter thousands of rows in single readable chains.',
        ],
        table: {
          headers: ['Method', 'Purpose', 'Example'],
          rows: [
            ['value_counts()', 'Frequency table sorted desc', 's.value_counts(normalize=True)'],
            ['sort_values() / sort_index()', 'Order by values or labels', 's.sort_values(ascending=False).head(3)'],
            ['between(lo, hi)', 'Inclusive range boolean mask', 'runs[runs.between(50, 99)].size'],
            ['clip(lo, hi)', 'Cap outliers to bounds', 'latency.clip(lower=10, upper=300)'],
            ['drop_duplicates()', 'Remove repeated values', 's.drop_duplicates(keep="last")'],
            ['isnull / dropna / fillna', 'Detect, drop, or impute NaNs', 's.fillna(s.median())'],
            ['isin([...]) / apply(fn)', 'Membership mask / custom transform', 's.apply(lambda x: "high" if x > 100 else "ok")'],
          ],
        },
        codeExamples: [
          {
            filename: 'series_methods_cleanup.py',
            label: 'Stats, Boolean Masks & Cleanup',
            snippet: `import numpy as np
import pandas as pd

if __name__ == "__main__":
    scores = pd.Series([0, 45, 52, 78, 102, 0, np.nan, 52, 115, 64], name="daily_runs")

    print("count (non-null):", scores.count(), "| nulls:", scores.isnull().sum())
    print("describe:\\n", scores.describe().round(2))

    # Boolean masks (use & / | / ~ with parentheses!)
    fifties = scores[scores.between(50, 99)].size
    centuries = scores[scores >= 100].size
    ducks = scores[scores == 0].size
    print(f"50s={fifties}, 100s={centuries}, ducks={ducks}")

    # Clean chain: impute NaN with median, clip extremes, label with apply
    cleaned = scores.fillna(scores.median()).clip(0, 100)
    labels = cleaned.apply(lambda x: "Century" if x == 100 else ("Zero" if x == 0 else "Active"))
    print("\\nCleaned unique:", cleaned.drop_duplicates().sort_values().tolist())
    print("Category counts:\\n", labels.value_counts())

    # Python built-in interop
    print("In index?", 0 in scores.index, "| isin [52, 78]:", scores.isin([52, 78]).sum())`,
          },
        ],
      }
    ),

    makePdLesson(
      'ds-pandas-dataframes-loc-iloc',
      3,
      'DataFrames: Creation, Inspection, loc vs iloc & Filtering',
      'DataFrames, loc & Filter',
      'Build 2D tables from lists/dicts/CSVs, inspect shape/info/describe/duplicated, master inclusive loc vs exclusive iloc, add derived columns, and filter cleanly.',
      {
        sectionLabel: 'Pandas',
        notebookPaths: [{ label: 'DataFrames Guide', path: '02_DataScience/04_PandasPython/05_pandas_dataframes.ipynb' }, { label: 'DataFrame Tasks', path: '02_DataScience/04_PandasPython/Task_05_Pandas_DataFrame.ipynb' }],
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'A DataFrame is a dictionary of Series sharing the same row index — every column can have its own dtype (int, float, string, category, bool).',
          'Never confuse .iloc and .loc: .iloc uses integer POSITIONS with an EXCLUSIVE stop (0:3 gives 0, 1, 2), while .loc uses LABELS with an INCLUSIVE stop ("a":"c" includes "c"!).',
        ],
        table: {
          headers: ['Selector', 'Lookup Type', 'Stop Bound', 'Example'],
          rows: [
            ['df["col"]', 'Single column → Series', '—', 'df["latency_ms"]'],
            ['df[["c1", "c2"]]', 'Multi-column → DataFrame', '—', 'df[["service", "latency_ms"]]'],
            ['df.iloc[0:3, 0:2]', 'Integer positions', 'EXCLUSIVE (0, 1, 2)', 'First 3 rows, first 2 cols'],
            ['df.loc["a":"c", ["x"]]', 'Row/Col labels', 'INCLUSIVE (a, b, c)', 'Named slice + bool masks'],
          ],
        },
        codeExamples: [
          {
            filename: 'dataframes_loc_filter.py',
            label: 'Inspect, loc/iloc & Compound Filters',
            snippet: `import pandas as pd

if __name__ == "__main__":
    df = pd.DataFrame({
        "service": ["auth", "rag", "search", "billing", "auth"],
        "tags": ["core|v2", "ai|gpu|v2", "core|cpu", "core|v1", "core|v2"],
        "latency_ms": [42, 310, 88, 120, 42],
        "error_rate": [0.2, 1.8, 0.5, 0.1, 0.2],
        "status": ["ok", "warn", "ok", "ok", "ok"],
    })

    # Inspect schema & deduplicate
    print("shape:", df.shape, "| duplicates:", df.duplicated().sum())
    df = df.drop_duplicates().rename(columns={"latency_ms": "p95_ms"})
    print("columns:", df.columns.tolist())

    # iloc (exclusive) vs loc (inclusive)
    print("\\niloc[0:2, 0:2]:\\n", df.iloc[0:2, 0:2])
    named = df.set_index("service")
    print("\\nloc['auth':'search', ['p95_ms']]:\\n", named.loc["auth":"search", ["p95_ms"]])

    # Compound filtering + string split membership + derived column
    high_risk = df[(df["p95_ms"] > 80) & (df["tags"].str.split("|").apply(lambda t: "ai" in t))]
    print("\\nHigh-risk AI services:\\n", high_risk[["service", "p95_ms", "error_rate"]])

    df["health_score"] = (100 - df["error_rate"] * 20).round(1)
    print("\\nWith derived column:\\n", df[["service", "p95_ms", "health_score"]])`,
          },
        ],
      }
    ),

    makePdLesson(
      'ds-pandas-sorting-analytics',
      4,
      'Categories, Multi-Column Sorting, GroupBy & Analytics Queries',
      'Sort, GroupBy & Analytics',
      'Shrink memory with astype("category"), sort by multiple columns with mixed directions and na_position, aggregate with groupby, and answer real head-to-head analytics questions.',
      {
        sectionLabel: 'Pandas',
        notebookPaths: [{ label: 'DataFrames Guide', path: '02_DataScience/04_PandasPython/05_pandas_dataframes.ipynb' }, { label: 'Analytics Tasks', path: '02_DataScience/04_PandasPython/Task_06_Pandas_DataFrame_2.ipynb' }],
        difficulty: 'Intermediate',
        readTime: '5 min read',
        leadParagraphs: [
          'Once your DataFrame is clean, Pandas shines as an in-memory analytics engine — convert repeated low-cardinality strings (like "region", "plan", or "season") to `category` dtype to slash memory usage and speed up groupby queries.',
        ],
        diagram: {
          caption: 'Split–Apply–Combine mental model behind every df.groupby() query.',
          steps: [
            { id: 'sp', label: '1. Split', sublabel: 'by key col(s)', detail: 'Groups rows sharing the same region, team, or season.', tone: 'stone' },
            { id: 'ap', label: '2. Apply', sublabel: 'agg / transform', detail: 'Computes mean, sum, count, nunique, or custom stats per bucket.', tone: 'sky' },
            { id: 'cb', label: '3. Combine', sublabel: 'summary table', detail: 'Returns a clean indexed Series or DataFrame ready to sort/plot.', tone: 'sage' },
          ],
        },
        codeExamples: [
          {
            filename: 'pandas_analytics_queries.py',
            label: 'Category, Multi-Sort & Match Tracker',
            snippet: `import numpy as np
import pandas as pd

def head_to_head(matches: pd.DataFrame, team_a: str, team_b: str) -> dict:
    sub = matches[
        ((matches["team1"] == team_a) & (matches["team2"] == team_b)) |
        ((matches["team1"] == team_b) & (matches["team2"] == team_a))
    ]
    total = len(sub)
    wins_a = int((sub["winner"] == team_a).sum())
    wins_b = int((sub["winner"] == team_b).sum())
    return {"matches": total, team_a: wins_a, team_b: wins_b, "draws": total - wins_a - wins_b}

if __name__ == "__main__":
    matches = pd.DataFrame({
        "season": ["2024", "2024", "2025", "2025", "2025"],
        "team1": ["Alpha", "Beta", "Alpha", "Gamma", "Alpha"],
        "team2": ["Beta", "Gamma", "Beta", "Alpha", "Beta"],
        "toss_winner": ["Alpha", "Gamma", "Beta", "Gamma", "Alpha"],
        "winner": ["Alpha", "Beta", "Alpha", np.nan, "Beta"],
        "margin": [18, 7, 25, np.nan, 4],
    })

    # Memory optimization via category dtype
    matches["season"] = matches["season"].astype("category")

    # Toss winner == match winner %
    valid = matches.dropna(subset=["winner"])
    toss_pct = (valid["toss_winner"] == valid["winner"]).mean() * 100
    print(f"Toss winner also won match: {toss_pct:.1f}%")

    # Multi-column sort with mixed order & NaNs placed last
    sorted_df = matches.sort_values(
        by=["season", "margin"],
        ascending=[True, False],
        na_position="last",
    )
    print("\\nSorted (season asc, margin desc, NaN last):\\n", sorted_df[["season", "team1", "team2", "margin"]])

    # Total appearances per team + GroupBy + Head-to-Head query
    total_played = matches["team1"].value_counts().add(matches["team2"].value_counts(), fill_value=0).astype(int)
    print("\\nTotal matches played:\\n", total_played.sort_values(ascending=False))
    print("\\nGroupBy winner avg margin:\\n", matches.groupby("winner")["margin"].mean())
    print("\\nHead-to-head Alpha vs Beta:", head_to_head(matches, "Alpha", "Beta"))`,
          },
        ],
        docLinks: [
          { source: 'Reference', label: 'Pandas GroupBy Guide', url: 'https://pandas.pydata.org/docs/user_guide/groupby.html' },
        ],
      }
    ),
  ],
};
