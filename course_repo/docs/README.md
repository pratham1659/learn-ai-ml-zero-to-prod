# Course Docs Index (`course_repo/docs/`)

Central index for architecture specs, roadmaps, and content planning notes. Keep entries short, structured, and synced with `course_repo/src/data/courses/`.

| Doc | Focus | Status |
| --- | --- | --- |
| [01_design_tokens_and_fonts.md](./01_design_tokens_and_fonts.md) | Warm parchment palette, typography, Role A/B/C & charcoal code tokens | Locked |
| [02_animation_and_query_ux.md](./02_animation_and_query_ux.md) | SQL Studio blueprint canvas, pan/zoom & animation vocabulary | Live |
| [03_sql_curriculum_blueprint.md](./03_sql_curriculum_blueprint.md) | Track 2 SQL & Databases 9-chapter curriculum | Live (37 lessons) |
| [04_implementation_plan.md](./04_implementation_plan.md) | Original webapp implementation milestones | Reference |
| [05_live_presence_plan.md](./05_live_presence_plan.md) | Cloudflare Workers + Durable Objects (WebSocket Hibernation) live viewer count | Planned |
| [06_interview_questions_plan.md](./06_interview_questions_plan.md) | AI Engineer interview Qs (20 real Qs, 8 design rounds) & `Interview Qs` tab spec | Planned |
| [07_content_backlog_and_roadmap.md](./07_content_backlog_and_roadmap.md) | Living 15-track checklist, source intake log & lesson/interview templates | Active |
| [08_ai_guardrails_notes.md](./08_ai_guardrails_notes.md) | AI Guardrails (Input, Output, Tool, HITL) extracted from PDF + flow diagram | Live (Track 14) |
| [09_session_handoff_context.md](./09_session_handoff_context.md) | Latest session handoff snapshot (11/15 tracks live, 5 PDFs audited, uncommitted PR checklist) | Current |
| [10_seeing_theory_notes.md](./10_seeing_theory_notes.md) | Full 6-topic × 3-section curriculum notes from Brown’s *Seeing Theory* → Track 6 | Building (Topic 1) |

## Maintenance Workflow (When Adding New Content)

1. **Drop raw source** (PDF / blog URL / notes) in `temp/` (gitignored) or reference by URL.
2. **Log the source** in [07_content_backlog_and_roadmap.md](./07_content_backlog_and_roadmap.md#source-intake-log).
3. **Add new subtopics** to the matching track checklist in `07_` **and** mirror them in `course_repo/src/data/courses/plannedSyllabus.ts`.
4. **Update interview prompts** (if applicable) in [06_interview_questions_plan.md](./06_interview_questions_plan.md).
5. **Run build check:** `cd course_repo && npm run build` (`tsc --noEmit && vite build`).
6. **Keep `course_repo/AGENTS.md` current** before compacting or switching devices.
