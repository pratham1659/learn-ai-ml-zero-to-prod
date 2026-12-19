# SQL & Databases — Original 9-Chapter Curriculum Blueprint

100% original syllabus grounded in **software engineering & DevOps domains** (following `AGENTS.md` — no medical/healthcare examples and zero copied prose).

## Canonical Demo Schema (Reused Across Lessons)

Keeping one small, intuitive schema dramatically lowers cognitive load:

```sql
teams       (id PK, name, oncall_channel)
services    (id PK, name, team_id FK, tier, latency_ms, status)
deployments (id PK, service_id FK, version, env, deployed_at, ok)
incidents   (id PK, service_id FK, severity, summary, resolved_at)
```

*(3–5 rows per table — readable in under 30 seconds.)*

## Chapter Roadmap (9 Chapters · 36 Planned Interactive Lessons)

| Ch | Chapter | Lessons (4 per chapter) | Key Visual Animation |
| --- | --- | --- | --- |
| **1** | **Database Basics & Schema** | 1. App ↔ DB ↔ Result flow · 2. Tables, rows & Primary Keys · 3. Column types & `NULL` · 4. `CREATE TABLE` & constraints | 3-pane flow, `NULL` hatch, `gh-shake` on duplicate PK |
| **2** | **Reading & Filtering (`SELECT`)** | 5. `SELECT` & column aliases · 6. `WHERE` conditions & `AND`/`OR` · 7. `IN`, `BETWEEN`, `LIKE` & `IS NULL` · 8. `ORDER BY`, `LIMIT` & `OFFSET` | Dim non-matching rows, `rr-flash` kept rows, pagination slice |
| **3** | **Writing & Updating Data** | 9. `INSERT` & `RETURNING` · 10. Safe `UPDATE` with `WHERE` · 11. `DELETE` & foreign-key safety · 12. `UPSERT` (`ON CONFLICT`) | `pop-in` row added, `fill-in` updated cell, rollback warning |
| **4** | **Joins & Relationships** | 13. Foreign keys (1-to-many) · 14. `INNER JOIN` matching · 15. `LEFT JOIN` & `NULL` rows · 16. Self-join & many-to-many | Marching `lk-flow` PK↔FK cables across Role A & Role B tables |
| **5** | **Grouping & Aggregation** | 17. `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` · 18. `GROUP BY` buckets · 19. `WHERE` vs `HAVING` · 20. Conditional `FILTER (WHERE ...)` | Color-clustered buckets + `bar-grow` metric bars |
| **6** | **Subqueries & CTEs** | 21. Scalar subqueries · 22. `EXISTS` vs `IN` · 23. `WITH` CTE pipelines · 24. Recursive CTEs (dependency trees) | Nested box collapse + step-by-step CTE temp tables |
| **7** | **Window Functions** | 25. `OVER()` without collapsing rows · 26. `PARTITION BY` frames · 27. `ROW_NUMBER`, `RANK`, `DENSE_RANK` · 28. `LAG`, `LEAD` & running totals | Partition brackets + neighbor arrows between rows |
| **8** | **Indexes & Query Performance** | 29. Full table scan vs B-Tree seek · 30. Composite index column order · 31. Reading `EXPLAIN ANALYZE` · 32. Covering indexes & Redis caching | `visit-a` slow scan sweep vs instant B-Tree jump |
| **9** | **Reliability & AI Vector Stores** | 33. ACID transactions & isolation · 34. Deadlocks & safe retries · 35. `JSONB` semi-structured queries · 36. `pgvector` similarity search for RAG | Commit/rollback gate + cosine top-K bar ranking |

## Phase Options

- **Option A (Fast & Complete Core — recommended)**: Ship **Chapters 1–5 live (20 lessons)** first with full 3-pane animated tables, then add **Chapters 6–9 (16 lessons)** as v1.2.
- **Option B (All at Once)**: Build all **9 chapters (36 lessons)** in one batch and flip **Track 2 (`SQL & Databases`)** from `Coming Soon` to **`Live · v1.0`**.
