# Live Viewer Presence — Future Implementation Note

Status: **Planned (implement when requested)**  
Goal: Show live viewer count per lesson and/or site-wide (e.g. `● 3 reading` or `● Someone else is here`) on the static Vercel SPA (`course_repo/`).

## Recommended Architecture: Cloudflare Workers + Durable Objects

```text
Browser tab (lesson / hub)
  │  WebSocket: wss://presence.<account>.workers.dev?room=lesson:<id>
  ▼
Cloudflare Worker ──► SQLite-backed Durable Object (1 room per key)
                        • WebSocket Hibernation enabled (zero idle duration cost)
                        • Broadcasts { count: ctx.getWebSockets().length } on join/close
                        • No database tables, no auth, no PII
```

### Cloudflare Free Tier Limits (SQLite-backed Durable Objects)
- **Requests:** 100,000 / day (connection opens + incoming messages; outgoing broadcasts are free)
- **Compute Duration:** 13,000 GB-s / day (hibernating sockets consume zero duration)
- **Constraint:** Free plan requires SQLite-backed Durable Objects (`new_sqlite_classes` in `wrangler.toml`).

## Alternative Option Comparison

| Option | Extra Setup | Bundle Impact | Best For |
| --- | --- | --- | --- |
| **Cloudflare Durable Objects** *(Preferred)* | 1 tiny Worker (~45 lines) via `wrangler` | Zero SDK (native WebSocket) | Fast global presence, huge free tier |
| **Supabase Realtime Presence** | Free project + 2 env vars | `@supabase/supabase-js` | Zero Worker code to deploy |
| **Upstash Redis + Vercel Function** | 1 serverless heartbeat route | Tiny fetch polling | Non-WebSocket fallback |

## Planned Integration Checklist (When Ready)
1. **Worker:** Add standalone Worker folder (e.g. `presence-worker/`) with `src/index.ts` and `wrangler.toml` using WebSocket Hibernation + `new_sqlite_classes`.
2. **Frontend Env:** Configure `VITE_PRESENCE_WS_URL` in Vercel (gracefully hide badge when unset so local dev/builds stay clean).
3. **Hook:** Add `course_repo/src/hooks/usePresence.ts` generating an ephemeral random tab connection to `global` and/or `lesson:<lessonId>`.
4. **UI Badge:** Add a tactile ink-bordered presence pill in `TopBar.tsx` and/or lesson header matching the warm-parchment theme (optionally hide until `count >= 2`).
5. **Guardrail Check:** Update `course_repo/AGENTS.md` to document the optional external presence endpoint if desired, then verify with `npm run build`.
