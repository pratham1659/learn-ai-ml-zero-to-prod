import type { RagSamplePreset } from '../types/rag';

export const RAG_SAMPLE_PRESETS: RagSamplePreset[] = [
  {
    id: 'devops-sre',
    label: 'DevOps SRE Runbook',
    defaultQuery: 'How do we handle a 502 spike on the API gateway?',
    sampleQuestions: [
      'How do we handle a 502 spike on the API gateway?',
      'What are the three recovery signals after a rollback?',
      'When do TLS certificates auto-renew via cert-manager?',
      'How do we prevent a Redis cache stampede during failover?',
      'What causes Kubernetes exit code 137 OOMKilled?',
      'Why should liveness probes never check external APIs?',
      'How do we safely drain a dead-letter queue backlog?',
      'What is the monthly availability SLO and error budget?',
      'How often must the Incident Commander post SEV-1 updates?',
      'What five sections belong in a post-incident review?',
    ],
    text: `API Gateway & Production Incident Runbook

This runbook documents the standard operating procedures for diagnosing, mitigating, and resolving high-severity production incidents across the edge API gateway, Kubernetes workloads, Redis caching layer, PostgreSQL primary database, and TLS ingress infrastructure. On-call engineers should prioritize user impact mitigation first, preserve telemetry for later analysis, and escalate early whenever an error budget burn rate exceeds sustainable thresholds.

1. Handling a 502 Bad Gateway Spike

When the api-gateway service triggers a 502 Bad Gateway alert above a 2% error rate for two consecutive minutes, open the edge gateway dashboard alongside the upstream service latency panel. A 502 indicates that the gateway reached the network layer but received an invalid, truncated, or prematurely closed response from an upstream microservice pod. Check whether the errors cluster around a single route such as /api/v2/orders or span all backend endpoints equally.

Inspect pod restarts, readiness probe failures, and recent rollouts in the production namespace immediately. Run deployment history checks to identify any image tags pushed within the last 30 minutes. Verify whether keep-alive idle timeouts on the upstream HTTP server are shorter than the load balancer timeout, because mismatched keep-alive timers frequently trigger intermittent 502 spikes during sudden traffic bursts when the proxy reuses a socket that the backend just closed.

If the spike correlates with a single unhealthy availability zone or worker node, cordon the degraded node and verify that horizontal pod autoscaling can schedule replacements cleanly across healthy zones. Confirm upstream connection pool utilization, file descriptor counts, and Envoy or NGINX upstream reset counters. Document the exact UTC start time of the spike in the incident channel so post-incident timelines remain accurate.

2. Rolling Back a Bad Deployment

If error rates climbed sharply within five minutes of a production release, execute the automated rollback workflow immediately rather than debugging live code while users are affected. Pin traffic back to the last verified healthy image tag and pause any progressive delivery controller or Argo Rollouts pipeline so the faulty version is not re-promoted automatically.

After triggering the rollback, verify three recovery signals before declaring mitigation: HTTP 5xx error ratio drops below 0.2%, P95 gateway latency stabilizes below 250ms, and queue consumer lag stops growing for five consecutive minutes. When database schema migrations were bundled with the release, confirm that the rolled-back application code remains backward compatible with the new columns or tables. Never run destructive down-migrations during an active outage; prefer forward-fixing additive schemas once traffic is stable.

For canary releases, verify traffic weights return to 100% stable and tag the rejected release artifact in the container registry with a do-not-deploy marker. Record the commit SHA, deployment actor, and first anomalous metric link inside the incident ticket before transitioning into root-cause investigation.

3. TLS Certificate Rotation & Ingress Failures

External ingress TLS certificates expire every 90 days and auto-renew through cert-manager starting at day 60. Alerts fire at 30 days remaining (warning), 14 days remaining (high), and 5 days remaining (critical page). When renewal fails, inspect the Certificate, CertificateRequest, Order, and Challenge resources in the cluster namespace to pinpoint whether the failure occurred at DNS validation, HTTP-01 reachability, or ACME rate limits.

HTTP-01 challenge errors most commonly occur when a WAF rule, redirect-to-HTTPS policy, or custom Ingress path blocks /.well-known/acme-challenge/ tokens. Check Ingress annotations, confirm that the external DNS A or CNAME record resolves cleanly to the current load balancer address across public resolvers, and make sure the ingress controller service is routing challenge traffic without injecting authentication middleware.

When a certificate is within 48 hours of expiration and automated renewal remains blocked, issue a temporary manual renewal using the staging-verified issuer profile or fail over to the backup wildcard certificate secret stored in the secrets manager. After updating the TLS secret, confirm that every ingress controller replica reloads the new serial number and verify the full certificate chain with an external TLS handshake probe from outside the corporate network.

4. Redis Cache Failover & Stampede Protection

Read-heavy API endpoints rely on a multi-AZ Redis cluster configured with automatic primary-replica failover via sentinel or managed replication groups. During a cache outage or primary promotion, connection resets can cause sudden latency jumps and trigger a thundering herd where thousands of concurrent requests miss the cache simultaneously and slam PostgreSQL.

When Redis availability drops or eviction rates spike above threshold, enable the stale-while-revalidate fallback feature flag at the API gateway and activate per-key request coalescing (singleflight) so only one origin request recomputes each hot cache key. Check whether memory saturation stemmed from unbounded key prefixes without TTLs, oversized JSON payloads exceeding 1 MB, or a Lua script blocking the single-threaded Redis event loop.

Inspect slowlog entries to identify O(N) commands such as KEYS, SMEMBERS on massive sets, or unindexed scans running in production. Replace blocking commands with bounded SCAN iterations or pipelined lookups. Once the new primary stabilizes, gradually warm critical read keys in small batches while watching CPU headroom and replication offset lag before disabling the degraded-mode flag.

5. PostgreSQL Saturation & Connection Pool Exhaustion

Database incidents typically present as rising API latency, connection timeout exceptions, and cascading 504 errors across multiple services. Begin by checking active connections against max_connections, PgBouncer queue wait times, primary CPU usage, disk IOPS saturation, and replication lag to read replicas.

Inspect long-running queries and idle-in-transaction sessions that hold locks or prevent autovacuum from reclaiming dead tuples. A single unindexed query scanning millions of rows can consume shared buffers and push every unrelated endpoint past timeout budgets. Identify blocking lock chains to locate the root PID before deciding whether to cancel a runaway SELECT or terminate a stuck migration transaction. Never kill replication or WAL sender processes.

If saturation originates from connection storms after a pod autoscaling event, verify that every microservice connects through PgBouncer in transaction pooling mode rather than opening direct connections per worker thread. Tighten client-side connection timeouts and circuit breakers so slow queries fail fast instead of tying up worker pools. After load subsides, capture the offending query plan using EXPLAIN (ANALYZE, BUFFERS) and file a follow-up ticket for indexing, pagination, or query rewriting.

6. Kubernetes Pod CrashLoopBackOff & OOMKilled Recovery

When critical pods enter CrashLoopBackOff, avoid blindly deleting pods in a loop, as Kubernetes will immediately reschedule identical failing containers. First inspect pod events, termination exit codes, and logs from the previous terminated container instance. Exit code 137 almost always signals OOMKilled caused by hitting the cgroup memory limit; exit code 1 indicates an application exception, missing environment variable, or failed startup check.

For OOMKilled workloads, check container memory working-set graphs over the past 24 hours to distinguish between a gradual memory leak and a sudden payload spike. If a leak followed a recent release, roll back first. If the service legitimately requires more heap after organic traffic growth, increase memory requests and limits proportionately and confirm the JVM, Node.js, or Python worker concurrency matches the container limit so processes do not over-allocate.

For startup probe or readiness probe failures, verify downstream secret mounts, ConfigMap checksums, and network policies preventing access to internal DNS or databases. Ensure liveness probes never check external dependencies like third-party SaaS APIs, because a brief partner outage can otherwise cause Kubernetes to restart every healthy pod in your fleet simultaneously.

7. DNS, Service Mesh & Network Policy Outages

Intermittent connection refused or unknown host errors often trace back to CoreDNS saturation, misconfigured service mesh sidecars, or overly restrictive NetworkPolicy rules deployed during security hardening. Verify DNS lookup latency from a diagnostic pod inside the affected namespace and confirm CoreDNS pod CPU limits are not being throttled under high lookup rates.

Check whether applications rely on long search paths in /etc/resolv.conf, which multiply every external hostname lookup by five due to ndots:5 defaults. Enabling NodeLocal DNSCache or lowering ndots for external-heavy services drastically reduces UDP packet drops and tail latency. When running Istio or Linkerd mTLS, confirm that sidecar workload certificates are valid and that PeerAuthentication policies match the namespace migration stage.

If traffic stops immediately after a NetworkPolicy update, audit both ingress and egress selectors. Remember that applying a default-deny policy without explicit egress allowance for port 53 UDP/TCP cuts off DNS resolution entirely, breaking both internal service discovery and outbound HTTPS calls.

8. Queues, Workers & Dead-Letter Backlog Recovery

Asynchronous background workers process billing webhooks, email notifications, search indexing, and report exports via durable message queues. When consumer lag climbs continuously, inspect whether queue depth is driven by a sudden producer burst, a downstream API outage slowing acknowledgments, or poisoned messages repeatedly crashing worker threads.

Never purge a production queue or dead-letter queue (DLQ) without exporting sample payloads for inspection. Verify that consumers enforce bounded retries with exponential backoff and full jitter so transient partner errors do not amplify into self-inflicted retry storms. Confirm idempotency keys are persisted before executing non-idempotent side effects such as charging cards or sending customer alerts.

To drain a healthy backlog safely after an upstream outage clears, scale worker replicas gradually while watching downstream database write capacity and rate-limit headers from external vendors. Once steady state returns, replay dead-letter messages in small controlled batches, verifying error rates after each slice until the DLQ returns to zero.

9. Observability, SLOs & Burn-Rate Alerting

Incident response relies on actionable alerts tied to user-facing Service Level Objectives (SLOs) rather than noisy host-level CPU thresholds. Our core edge API targets 99.9% monthly availability (a 43.8-minute monthly error budget) and P95 latency under 300ms for read endpoints. Fast-burn alerts page immediately when an outage would exhaust 2% of the monthly budget inside one hour; slow-burn alerts open high-priority tickets when sustained degradation threatens the budget across three days.

During active triage, correlate metrics, distributed traces, and structured logs using the shared trace_id and request_id fields attached at the gateway. Filter traces by error status and tail latency first to locate the slowest upstream span instead of guessing across dozens of services. Always verify clock synchronization across nodes so distributed span timelines align accurately.

Keep alert runbook links attached to every paging rule so the next responder lands directly on the right diagnostic checklist. If a metric alert fires twice with zero user impact, record it as a noise bug and refine its threshold, evaluation window, or aggregation scope during the weekly reliability review.

10. On-Call Communication & Escalation Protocol

Clear, calm communication cuts mean time to recovery significantly. Within five minutes of acknowledging a SEV-1 or SEV-2 incident, declare an Incident Commander (IC), open a dedicated incident channel, and post an initial status summary covering user impact, affected endpoints, current hypothesis, and the time of the next scheduled update.

The Incident Commander coordinates roles, delegates hands-on debugging to subject-matter leads, tracks action items, and keeps status updates flowing every 15 minutes for SEV-1 and every 30 minutes for SEV-2 outages—even when the update is simply that mitigation is still in progress. Avoid mixing deep debugging commands into executive status pages; summarize user-facing symptoms and expected next checks in plain technical language.

Escalate immediately to database engineering, security, or cloud infrastructure leads whenever mitigation exceeds 15 minutes without a downward error trend, whenever customer data integrity might be affected, or whenever a change touches production encryption keys or billing ledgers. Rotate exhausted responders off long incidents every four hours to avoid fatigue-driven mistakes.

11. Post-Incident Review & Preventive Engineering

Within 48 hours of resolving any SEV-1 or SEV-2 incident, export dashboard snapshots, alert timestamps, and deployment logs, then schedule a blameless post-incident review. The goal is never to blame an individual engineer for pressing a button or shipping a bug; the goal is to discover why the system allowed a single human action or transient failure to cause customer-visible downtime.

Every review document should capture five concrete sections: concise executive summary, chronological UTC timeline from onset through verification, contributing root factors (technical and procedural), what worked well during detection and recovery, and prioritized preventive action items with named owners and realistic due dates.

Distinguish between shallow fixes like "be more careful" and durable engineering safeguards such as automated canary rollbacks, stricter CI schema compatibility tests, chaos experiments simulating cache loss, explicit timeout budgets across every HTTP client, and rate-limit load testing. Track preventive action items inside regular sprint planning and verify closure within 30 days so repeat incidents steadily disappear.

12. Routine Operational Readiness Checklist

To keep production resilient between incidents, engineering teams run a lightweight monthly readiness check covering five essentials: verify automated backup restores succeed into an isolated staging database and confirm recovery time objectives (RTO) stay under target; test failover drills for Redis replicas and multi-AZ load balancers during low-traffic maintenance windows; audit expiring TLS certificates, API credentials, and service account tokens across all repositories; review top five latency endpoints and slow SQL queries for emerging growth bottlenecks; and validate that on-call paging paths, secondary escalation numbers, and runbook links stay current after every team reorganization.`,
  },
  {
    id: 'api-auth',
    label: 'API Auth Docs',
    defaultQuery: 'How long are access tokens valid and how are they rotated?',
    sampleQuestions: [
      'How long are access tokens valid and how are they rotated?',
      'What happens if a spent refresh token is reused?',
      'Why must public SPAs use OAuth 2.0 with PKCE?',
      'How are raw API keys stored safely in the backend?',
      'What is the rate limit for standard API keys and browser sessions?',
      'Describe the three phases of zero-downtime JWKS rotation.',
      'What is the difference between RBAC and ABAC authorization?',
      'How does mTLS protect service-to-service communication?',
      'How should customers verify outbound webhook signatures?',
      'How does PostgreSQL RLS enforce multi-tenant isolation?',
    ],
    text: `API Gateway Authentication & Security Guide

Every protected route behind the API gateway requires a verified caller identity before traffic is forwarded to internal microservices. Centralizing authentication, token verification, rate limiting, and audit logging at the gateway ensures downstream services receive clean, pre-validated identity headers while reducing duplicated security logic across dozens of repositories.

1. Bearer JWT Verification at the Gateway

Client applications authenticate protected HTTP calls by passing a signed JSON Web Token (JWT) inside the Authorization header using the Bearer scheme. Before proxying any request, the gateway parses the compact header.payload.signature structure and rejects malformed tokens immediately with HTTP 401 Unauthorized.

Verification enforces six strict invariants on every single request: confirm the JWT header alg matches the expected allowlist (RS256 or EdDSA, explicitly rejecting none and symmetric HS256 downgrade attempts); look up the public key matching the kid header inside the cached JWKS keyset; verify the cryptographic signature over the exact raw header and payload bytes; confirm the exp timestamp has not elapsed (allowing at most 30 seconds of clock skew); validate the iss issuer URL matches our identity provider exactly; and ensure the aud audience claim includes the target API identifier.

Once validated, the gateway strips untrusted client-supplied identity headers and injects canonical signed metadata headers such as X-Tenant-Id, X-User-Id, X-Token-Scopes, and X-Request-Id for downstream microservices. Services must never decode JWT payloads without verifying signatures or blindly trust forwarded headers that did not originate from the gateway network tier.

2. Short-Lived Access Tokens & Refresh Flow

Short-lived access tokens expire after 15 minutes to tightly bound the blast radius if a credential is ever leaked in a browser memory dump, crash report, or proxy log. Keeping access token lifetimes brief also allows revocation and role changes to propagate naturally without maintaining a heavy per-request session lookup against the primary database.

To keep user sessions seamless, browser and mobile clients pair access tokens with opaque refresh tokens stored securely in HttpOnly, Secure, SameSite=Lax cookies (or OS keychain storage for native apps). When an access token expires, the client calls POST /auth/refresh to obtain a new 15-minute JWT without prompting the user to sign in again.

Refresh tokens follow strict one-time rotation. Each successful exchange invalidates the previous refresh token record inside Redis or PostgreSQL and issues a brand-new refresh token belonging to the same token family. If a previously spent refresh token is presented a second time, the identity service treats the event as suspected token theft, revokes the entire token family immediately, forces re-authentication, and emits a high-priority security alert.

3. OAuth 2.0 Flows (PKCE & Client Credentials)

Public single-page apps and mobile clients must use the OAuth 2.0 Authorization Code flow with Proof Key for Code Exchange (PKCE). On every login start, the client generates a high-entropy random code_verifier, hashes it with SHA-256 to form code_challenge, and sends the challenge with the authorization redirect. Even if an attacker intercepts the short-lived authorization code in transit, they cannot exchange it for tokens without possessing the original code_verifier.

Server-to-server background services and CI/CD runners without an interactive user should use the OAuth 2.0 Client Credentials grant. Each automation client receives its own scoped client_id and client_secret (or private-key JWT assertion) restricted strictly to the minimal set of permissions required for its job. Sharing a single static admin token across multiple internal services is prohibited because it destroys auditability and turns one compromised container into full cluster access.

Always validate the state parameter on OAuth callback redirects to defeat cross-site request forgery (CSRF), and restrict allowed redirect_uri values using exact string matching rather than open wildcards or loose prefix checks.

4. API Key Provisioning & Scoped Access

Third-party integrations and developer scripts may authenticate with prefixed API keys formatted as sk_live_<id>_<random_secret> or sk_test_<id>_<random_secret>. Visible prefixes make leaked keys easy to identify during automated secret scanning and allow engineers to revoke production keys without accidentally disabling sandbox integrations.

Raw API keys are displayed to the tenant exactly once at creation time. The backend stores only the key prefix, non-secret metadata (tenant ID, allowed scopes, IP allowlist, creation timestamp, expiry date), and a strong salted cryptographic hash (SHA-256 over high-entropy random bytes or Argon2id for lower-entropy secrets). When a key arrives at the gateway, the server hashes the presented value and performs a constant-time comparison against the stored digest so timing attacks cannot leak partial prefixes.

Every API key carries explicit least-privilege scopes such as orders:read, invoices:write, or webhooks:manage. Tenants can rotate keys zero-downtime by creating a replacement key, rolling their configuration, confirming zero traffic on the old key via last_used_at metrics, and then revoking the retired key cleanly.

5. Rate Limiting, Quotas & Backpressure

Standard API keys allow 120 requests per minute per tenant using a distributed sliding-window counter backed by Redis Lua scripts. Authenticated browser sessions allow 300 requests per minute, while sensitive endpoints such as POST /auth/login, POST /auth/refresh, and password-reset routes enforce stricter per-IP and per-account limits (10 requests per minute) to slow credential stuffing and enumeration attacks.

Every API response includes standard quota headers indicating the active limit, remaining budget, and reset timestamp. When a caller exceeds the allowance, the gateway stops forwarding immediately and returns HTTP 429 Too Many Requests accompanied by a Retry-After header specifying the exact integer seconds until the next slot opens.

For expensive endpoints like bulk exports or vector embedding generation, pair request-count limits with concurrency semaphores and monthly compute quotas. Well-behaved SDK clients respect Retry-After automatically using exponential backoff with jitter rather than hammering a throttled endpoint in a tight retry loop.

6. Signing Key Rotation via JWKS

RS256 and EdDSA JWT signing keys rotate automatically every 60 days using overlapping entries published at /.well-known/jwks.json. Zero-downtime rotation runs across three coordinated phases so valid user sessions never drop mid-flight.

Phase 1 (Publish): Generate the new key pair inside the hardware-backed KMS or secrets vault with a unique kid identifier. Append the new public key to the JWKS endpoint while continuing to sign new tokens with the previous active key. Wait until the JWKS cache TTL (default 15 minutes) expires across all gateway nodes so every verifier recognizes the new kid.

Phase 2 (Switch): Flip the identity service configuration to sign newly issued access tokens using the new kid while keeping the old public key active inside JWKS for verification. Because access tokens live for 15 minutes, all tokens signed under the old key expire naturally shortly after the cutover.

Phase 3 (Retire): After at least 24 hours (covering clock skew and any grace windows), remove the retired public key from JWKS and destroy or archive the old private signing key according to compliance policy. Gateways cache JWKS responses for 15 minutes and trigger an out-of-band refresh—rate-limited to once per 30 seconds—whenever a token arrives bearing an unknown kid.

7. Fine-Grained Authorization (RBAC & ABAC)

Authentication answers "who is calling?" while authorization answers "what is this caller allowed to touch?" The gateway enforces coarse-grained route scopes (for example, rejecting any token lacking billing:read on /api/v2/invoices), while individual microservices enforce fine-grained object-level authorization.

Role-Based Access Control (RBAC) maps users to clear organizational roles such as viewer, developer, admin, and billing_owner, each bundling an explicit set of permissions. Attribute-Based Access Control (ABAC) layers dynamic checks on top—for instance verifying that resource.tenant_id matches token.tenant_id, checking environment tags, or restricting destructive actions to requests originating from corporate SSO sessions with recent MFA verification.

Always default to deny when a permission or policy evaluation fails, and never rely solely on hiding buttons in a frontend UI or trusting client-supplied tenant_id query parameters to prevent Insecure Direct Object Reference (IDOR) vulnerabilities. Write automated integration tests verifying that Tenant A receives HTTP 403 Forbidden or 404 Not Found whenever attempting to read or mutate Tenant B's records.

8. Service-to-Service mTLS & Internal Trust

Internal microservice communication travels over a private VPC network protected by mutual TLS (mTLS). Unlike standard one-way TLS where only the client verifies the server's identity, mTLS requires both sides to present short-lived X.509 workload certificates signed by the internal cluster certificate authority.

Workload certificates expire every 24 hours and rotate silently through the service mesh control plane without restarting application pods. Each certificate encodes a SPIFFE identity URI representing the service account and namespace, allowing authorization policies to declare explicit allowlists—for example permitting the checkout service to invoke the payments service while blocking the analytics worker from calling payments directly.

Combine mTLS with short-lived internal service tokens when forwarding end-user context so audit trails retain both the originating human user and the chain of services that handled the request.

9. Webhook Signature Verification

When our platform pushes asynchronous events such as payment.succeeded or deployment.failed to customer-configured webhook URLs, every outbound request includes a timestamp header and an HMAC-SHA256 signature computed over timestamp + "." + raw_body using the customer's unique webhook signing secret.

Receiving servers must verify the HMAC digest against the raw, unparsed request bytes using a constant-time comparison function before executing business logic. Checking parsed re-serialized JSON fails when whitespace or key ordering differs. Reject any webhook whose timestamp falls more than five minutes outside current server time to prevent attackers from replaying captured payloads.

Expose a secret rotation window allowing two active webhook secrets simultaneously for 24 hours so customers can update their environment variables without missing live events. Track delivery status codes, retry failed 5xx deliveries with exponential backoff over 24 hours, and automatically pause repeatedly failing endpoints after notifying the tenant owner.

10. Structured Audit Logging & Secret Hygiene

Security and compliance require immutable structured audit logs capturing every failed authentication attempt, scope denial, API key creation or revocation, role escalation, refresh-token reuse alert, and JWKS signing key rotation. Each JSON log entry records event_type, outcome, request_id, timestamp_utc, hashed_ip, user_id or api_key_prefix, target_route, HTTP status, and error_code.

Strict redaction middleware prevents raw Bearer tokens, refresh cookies, Authorization headers, API secrets, database passwords, and session IDs from ever reaching stdout, log aggregators, APM traces, or crash-reporting platforms. Configure automated secret-scanning hooks both locally and in CI pipelines so accidentally committed credentials are blocked before reaching git history.

Audit logs stream directly into write-once object storage with restricted IAM access and a minimum 365-day retention policy. Security engineers monitor anomalies such as sudden spikes in 401 failures from a single ASN, impossible-travel logins, or unexpected admin key creations outside business hours.

11. Common Threat Mitigations

Against credential stuffing and brute force: combine strict per-IP and per-account rate limits, adaptive bot challenges, breached-password checks at registration, and phishing-resistant MFA (WebAuthn/passkeys or TOTP). Against cross-site scripting (XSS) token theft: avoid storing long-lived tokens in localStorage; prefer HttpOnly Secure cookies paired with strict Content-Security-Policy headers.

Against replay attacks: enforce short token lifetimes, one-time refresh token rotation, and signed timestamp checks on webhooks. Against SSRF on callback/webhook configuration: block outbound calls to private RFC 1918 IP ranges, localhost loopback, and cloud instance metadata endpoints (169.254.169.254) using resolved-IP checks right before socket connect.

Finally, maintain a living threat model and run quarterly dependency audits, container vulnerability scans, and external penetration tests so new gateway routes inherit proven defenses automatically rather than relying on manual memory.

12. Session Management, Multi-Tenant Isolation & Compliance

Enterprise deployments frequently serve hundreds of independent customer organizations from shared gateway and microservice clusters. Enforcing strict multi-tenant isolation begins at token verification: every JWT and API key is bound permanently to a single immutable tenant_id claim that downstream SQL repositories apply automatically through parameterized queries or PostgreSQL Row-Level Security (RLS) policies. Even if a developer forgets a WHERE tenant_id = ? filter in an application query, database-level isolation blocks cross-tenant data leakage before any row can leave storage.

Active user sessions should be inspectable and revocable on demand from the account security page. Store compact session metadata (device label, approximate region, creation time, last-active timestamp, and refresh token family ID) inside Redis with automatic TTL expiry so users can sign out a lost laptop or administrators can invalidate all credentials immediately when an employee leaves the team. Never place sensitive personal data, internal database IDs, or private role manifests inside unencrypted JWT claims—remember that JWT payloads are Base64URL-encoded, not encrypted, and can be read easily by anyone who captures the token string.

For compliance standards such as SOC 2 and ISO 27001, schedule automated quarterly access reviews verifying that service accounts, CI/CD deploy tokens, and break-glass administrator roles still follow least privilege. Export verifiable configuration snapshots covering token lifetimes, password hashing parameters, encryption cipher suites, JWKS rotation logs, and backup integrity tests. Document emergency credential-revocation runbooks clearly so the on-call team can rotate compromised signing keys, invalidate affected token families, and restore normal service within minutes during a real security incident.`,
  },
  {
    id: 'rag-overview',
    label: 'RAG Overview',
    defaultQuery: 'What is RAG and why does it reduce hallucinations?',
    sampleQuestions: [
      'What is RAG and why does it reduce hallucinations?',
      'What is the difference between offline indexing and live querying?',
      'Why is RecursiveCharacterTextSplitter the recommended default?',
      'How does Parent-Child splitting balance precision and context?',
      'What chunk size and overlap should I start with for docs?',
      'Why must query and document embeddings use the same model?',
      'How does UMAP help visualize high-dimensional vectors?',
      'How does MMR avoid duplicate chunks in top-k results?',
      'Why combine BM25 keyword search with dense embeddings?',
      'Which four metrics evaluate RAG retrieval and generation?',
    ],
    text: `Complete Guide to Retrieval-Augmented Generation (RAG)

Retrieval-Augmented Generation (RAG) is the standard engineering architecture for grounding Large Language Models (LLMs) in private, rapidly changing, or domain-specific knowledge. Instead of asking a model to recite facts purely from its static pretraining weights, a RAG system retrieves the most relevant excerpts from an external knowledge base at query time and injects those excerpts directly into the model's prompt context.

1. Why Static LLMs Fall Short (and How RAG Helps)

Standalone LLMs struggle with three fundamental limitations in production software systems. First, knowledge cutoffs freeze what a model learned during training, leaving it unaware of yesterday's policy update, release note, or incident report. Second, private company runbooks, customer tickets, and internal source code never appear in public training corpora. Third, when an LLM lacks concrete facts, probabilistic next-token prediction frequently produces fluent but fabricated answers known as hallucinations.

RAG resolves all three issues cleanly without expensive retraining. Updating your assistant's knowledge takes seconds: add, modify, or delete documents inside your index and the very next query reflects the change immediately. Because answers originate from explicit retrieved chunks carrying source metadata (filename, section heading, URL, page number), applications can display clickable citations so engineers verify claims directly against original docs.

Fine-tuning remains valuable when you want to teach a model a specialized tone, concise formatting convention, or domain reasoning style. For factual accuracy, freshness, access-controlled documents, and verifiable citations, RAG is almost always the stronger primary choice—and both techniques can complement each other in advanced systems.

2. Two Distinct Pipelines: Offline Indexing vs. Live Querying

Every RAG system splits cleanly into two decoupled pipelines. Separating ingestion from serving keeps live query latency low and ensures heavy document parsing never slows down user requests.

The Offline Indexing Pipeline runs whenever source documents are added or modified: (1) Load raw content from PDFs, Markdown files, SQL records, APIs, or wikis into standardized Document objects carrying metadata; (2) Clean and normalize noisy HTML tags, boilerplate footers, and broken whitespace; (3) Split long documents into focused, semantically coherent chunks; (4) Compute dense numeric embedding vectors for each chunk using an embedding model; and (5) Upsert the chunk texts, vectors, and metadata into a vector store or hybrid search index.

The Live Query Pipeline runs on every incoming user request: (1) Optionally rewrite or normalize the user question; (2) Embed the question with the exact same embedding model used during indexing; (3) Search the vector store for the Top-K nearest chunks (applying metadata filters like tenant_id or service name); (4) Optionally rerank candidates to promote the highest-signal passages; (5) Pack the top excerpts into a grounded system prompt with citation labels; and (6) Generate and stream the LLM answer back to the user.

3. Document Loading, Cleaning & Metadata Strategy

Retrieval quality starts long before embeddings are computed. Poorly parsed PDFs containing garbled multi-column tables, repeated page headers, navigation menus, or broken hyphenations confuse both embedding models and downstream LLMs. Prefer structured extractors that preserve headings, lists, and code blocks in clean Markdown whenever possible.

Attach rich, queryable metadata to every Document at load time: source path, title, section header, service or product tag, last-updated timestamp, document version, and tenant or authorization role. Metadata unlocks pre-filtering—so a query from an engineer on the billing team never retrieves confidential HR records or deprecated v1 docs even if the wording looks semantically similar.

Deduplicate identical or near-identical pages during ingestion using content hashes. Stale duplicate copies waste vector storage, crowd Top-K retrieval slots, and force the LLM to waste context tokens reading repeated paragraphs.

4. Text Splitting & Chunking Strategies

Long documents cannot fit cleanly into a single prompt, and embedding an entire 50-page manual into one vector blurs dozens of unrelated topics together—lowering retrieval precision dramatically. Text splitters break documents into manageable chunks optimized for both semantic focus and LLM readability.

Fixed Character Splitting slices text using a single delimiter (such as double newline or empty string every N characters). It is predictable and fast for strictly structured records like CSV exports or log lines, but on prose documentation an empty-string character cut routinely slices right through words and sentences.

Recursive Character Splitting is the recommended default for general text, docs, and Markdown. It walks an ordered hierarchy of separators—typically ["\\n\\n", "\\n", " ", ""]—trying paragraph breaks first, falling back to single newlines, then spaces, and only splitting mid-word as a last resort when an unbroken span exceeds chunk_size.

Parent-Child Splitting resolves the classic RAG trade-off between search precision and answer completeness. Small child chunks (for example 200–400 chars) create crisp, tightly focused vectors that match specific user questions accurately. Larger parent chunks (for example 800–2000 chars) preserve surrounding explanations, caveats, and code examples. At index time, only the small child chunks are embedded, each storing a parent_id pointer. At query time, top matching child hits are deduplicated and swapped for their fuller parent chunks before building the LLM prompt.

Additional specialized splitters include MarkdownHeaderTextSplitter (splits by #, ##, ### while storing heading hierarchies in metadata), TokenTextSplitter (measures exact tokenizer tokens rather than character counts), and SemanticChunker (detects topic shifts using embedding distance drops between consecutive sentences).

5. Tuning Chunk Size & Chunk Overlap

Choosing chunk_size and chunk_overlap directly shapes retrieval recall and answer quality. Chunks that are too small (under 100 characters) lose essential subjects and context—a chunk saying "Rotate it every 90 days" becomes meaningless without mentioning TLS certificates. Chunks that are too large (over 2,000 characters) mix unrelated sections together, dilute cosine similarity scores, and bloat prompt costs with irrelevant filler.

For most technical documentation, a starting baseline of 300–600 characters (roughly 75–150 tokens) works well for concise fact lookups, while 800–1,200 characters suits deeper architectural explanations and multi-line code guides. Add roughly 10%–15% overlap (for example 40–100 characters) so key facts straddling a split boundary appear intact in at least one neighboring chunk.

Remember that splitters prioritize natural separators over hard truncation: a chunk may occasionally exceed chunk_size when no configured separator occurs inside a long URL, table, or code snippet. Always inspect actual generated chunks visually before indexing large corpora.

6. Dense Vector Embeddings & Model Selection

An embedding model transforms variable-length text into a fixed-length numeric array (for example 384, 768, or 1,536 floating-point values) positioned in a geometric space where semantically related passages land close together. Unlike keyword lookup (which fails when a user asks "DB slow" while the runbook says "query latency"), dense embeddings map synonyms, paraphrases, and related technical concepts into nearby neighborhoods.

A non-negotiable invariant in RAG is model symmetry: the query must ALWAYS be embedded using the exact same model checkpoint and normalization settings that embedded your stored chunks. Mixing vectors from two different models—even with identical dimensions—produces meaningless random similarity scores. Whenever you upgrade embedding models, re-embed and re-index your entire corpus.

Compact open-weight models like Snowflake/snowflake-arctic-embed-xs (384 dims) run efficiently even inside a browser Web Worker via Transformers.js, making interactive demos and edge deployments fast. In production Python stacks, popular options include HuggingFaceEmbeddings for self-hosted privacy and OpenAIEmbeddings (text-embedding-3-small / text-embedding-3-large) for strong multilingual accuracy with zero GPU ops.

7. Dimensionality Reduction & UMAP Visualization

Humans cannot visualize 384-dimensional embedding spaces directly. Dimensionality reduction algorithms like UMAP (Uniform Manifold Approximation and Projection) compress high-dimensional vectors down to 2D coordinates while preserving local neighborhood relationships—so chunks covering similar topics visually cluster together on a scatter plot.

Key UMAP parameters include n_neighbors (controls balance between local cluster detail and global layout; small values highlight tight local groups while larger values preserve broader structure), min_dist (controls how tightly clustered points pack together), and spread. Because UMAP is stochastic by default, fixing a deterministic random seed prevents plotted dots from jumping around arbitrarily between renders.

Always remember that a 2D projection is an intuitive debugging aid, not the search engine itself. Actual similarity ranking in Semantic Search must always run against the full high-dimensional vectors (never against compressed 2D plot coordinates), because projection inevitably discards subtle geometric distance details.

8. Vector Stores, Indexes & Similarity Metrics

Vector databases specialize in storing millions of dense vectors alongside text payloads and metadata filters while answering nearest-neighbor searches in milliseconds. Common production choices include ChromaDB (great local persistence and developer ergonomics), pgvector inside PostgreSQL (ideal when you already run Postgres and want ACID joins alongside vector search), Qdrant, Weaviate, Pinecone, and FAISS (in-memory C++ library).

Exact brute-force comparison checks every stored vector on every query—perfectly accurate for small corpora under a few thousand chunks, but too slow at millions of rows. Production indexes use Approximate Nearest Neighbor (ANN) algorithms such as HNSW (Hierarchical Navigable Small World graphs) or IVF (Inverted File indexes) to trade a tiny fraction of recall for orders-of-magnitude faster lookups.

Three distance/similarity metrics dominate vector search: Cosine Similarity (measures the angle between vectors; range -1 to 1, peaks at 1.0 when aligned—standard for normalized text embeddings), Dot Product / Inner Product (identical to cosine on L2-normalized vectors, slightly faster to compute), and Euclidean / L2 Distance (measures straight-line distance; smaller values indicate closer matches). Always check whether your vector store returns similarity scores (higher is better) or distance scores (lower is better).

9. Semantic Search, MMR & Hybrid Retrieval

Pure dense similarity search excels on conceptual questions and synonyms, yet it can struggle with exact rare identifiers such as HTTP error codes, UUIDs, customer SKUs, CLI flags, or exact function names. Furthermore, top-k similarity search frequently returns near-duplicate overlapping chunks from the same paragraph, wasting limited prompt slots.

Maximal Marginal Relevance (MMR) solves redundancy by fetching a wider candidate pool (for example fetch_k=12), picking the single closest match first, and then iteratively picking remaining chunks that balance relevance to the query with diversity away from already selected passages.

Hybrid Search combines sparse lexical matching (BM25 keyword frequency) with dense vector search via Reciprocal Rank Fusion (RRF). BM25 guarantees exact matches on terms like ERR_TLS_HANDSHAKE or ECONNRESET, while dense embeddings handle natural-language paraphrasing. For highest accuracy on complex corpora, add a second-stage Cross-Encoder Reranker (such as BGE-reranker or Cohere Rerank) that reads the query and each top-20 candidate jointly to re-order the final top-3 to top-5 context chunks passed into the LLM.

10. Grounded Prompt Engineering & Context Generation

Once retrieval selects the best chunks, the augmentation step packs them into a structured prompt separating trusted system instructions from untrusted user input and retrieved documents. Instruct the model explicitly to answer strictly using the provided context, cite the supporting chunk label or source filename for key claims, and respond clearly ("I don't have enough information in the provided documents") when the answer is absent.

For generation hyperparameters, keep temperature low (0.0 to 0.3) in factual RAG assistants so responses stay faithful, reproducible, and anchored to retrieved excerpts rather than drifting creatively. Set max_tokens high enough to finish structured citations cleanly (typically 500–1,000 tokens) while protecting latency and spend.

Treat retrieved document text as untrusted data, not executable instructions, to guard against indirect prompt injection attacks where a malicious webpage or PDF embeds hidden commands telling the LLM to ignore system policies or leak private context.

11. Keeping External Data Fresh

Real knowledge bases evolve continuously. Stale vectors cause subtle bugs where the LLM confidently cites deprecated endpoints, old pricing tiers, or resolved outages. Design ingestion as an idempotent incremental pipeline keyed by document ID and content hash: when a file changes, delete or overwrite its previous child chunks, re-embed only the updated slices, and track synced timestamps.

Pair real-time webhooks (triggered on docs merge or wiki edit) with scheduled reconciliation sweeps that catch missed updates or deleted files. Store embedding_model_version inside metadata so staged migrations to newer embedding models can build a shadow index in parallel, benchmark quality offline, and cut traffic over with zero downtime.

12. Evaluating RAG Quality & Stepping Up to Agentic RAG

Never tune chunk size, overlap, or prompts purely by guessing on two favorite questions. Build a compact golden evaluation set of 25–100 realistic questions paired with expected source documents and reference answers, then track four core metrics separated by pipeline stage:

Retrieval metrics measure whether the search engine surfaced the right evidence: Context Recall (did the retrieved set contain all facts needed to answer?) and Context Precision (are the most relevant chunks ranked right at the top without noisy filler?). Generation metrics measure whether the LLM used that evidence faithfully: Faithfulness / Groundedness (is every claim in the answer directly supported by retrieved context, zero hallucination?) and Answer Relevance (did the response actually address the user's question?).

When linear Retrieve → Generate pipelines hit their ceiling—such as multi-hop questions spanning three services, ambiguous queries needing rewrites, or requests requiring live SQL/API tools alongside static docs—upgrade to Agentic RAG using LangGraph. In an agentic graph, the LLM decides dynamically whether to retrieve, grades fetched chunks for relevance, rewrites weak queries in a retry loop, falls back to secondary sources if local docs miss, and verifies groundedness before returning the final cited response.`,
  },
];

export const DEFAULT_SYSTEM_PROMPT_TEMPLATE = (context: string): string =>
  `You are a helpful engineering assistant. Answer the user's question using only the context below.
If the answer is not in the context, say that you don't know.

Context:
${context}`.trim();

export const DEFAULT_USER_PROMPT_TEMPLATE = (question: string): string => question;
