/* Verified external-ready evaluation dataset for the Weave Router Report.
 * Created by Jeremiah Lee (Dexia Digi) — dexiadigi@gmail.com
 * Client stack: OpenCode + Managed Weave Router (router.weaveos.com, weave/auto).
 * Full evidence pack, frozen oracle artifacts, and harnesses available on request.
 */
window.WEAVE_REPORT_DATA = {
  meta: {
    program: "Independent Engineering Evaluation of Managed Weave Router",
    author: "Jeremiah Lee (Dexia Digi)",
    email: "dexiadigi@gmail.com",
    clientStack: "OpenCode + Managed Weave Router (router.weaveos.com · weave/auto)",
    endpoint: "router.weaveos.com",
    modelAlias: "weave/auto",
    window: "2026-12-01 → 2026-12-03",
    sessionsCount: 5,
    budgetTotalUsd: 45.0,
    budgetSpentUsd: 0.034523,
    budgetSpentShort: "$0.0345",
    budgetRemainingUsd: 44.9655,
    ledgerRowsCount: 49,
    latencyTimedCount: 48,
    latencyMeanMs: 13313.3,
    latencyMedianMs: 4436.0,
    latencyMinMs: 1223,
    latencyMaxMs: 94055,
    modelsServed: [
      { model: "xiaomi/mimo-v2.6-pro", count: 47, pct: 95.9, role: "Served for nearly all live calls despite varied routing requests" },
      { model: "inclusionai/ling-3.0-flash", count: 1, pct: 2.0, role: "Initial manual 2+2 probe (P0)" },
      { model: "? (90s client timeout)", count: 1, pct: 2.0, role: "Substantive tool-loop continuation timed out at 90,088 ms (I-006)" }
    ],
    verdictHeadline: "Trustworthy Under Supervision. Unsafe Unsupervised.",
    productFraming: "A coding agent that becomes trustworthy under oracle supervision."
  },

  executiveTakeaways: [
    {
      num: "01",
      tag: "Controlled Batches",
      tone: "emerald",
      title: "Batched & Commanded Work Is Reliable",
      body: "5 real structured workloads completed with near-perfect batched reliability: P-B long-doc (60/60), P-C unattended cron (3/3 after harness fix), P-D parallel fan-out (35/35), P-E i18n + vision (8/8), and P-F long output (repaired harness).",
      verification: "Verified via 5 dedicated Python workload harnesses (P-B through P-F) logging every API response and cost/latency header into the 49-row evaluation ledger. Harnesses available on request."
    },
    {
      num: "02",
      tag: "Agentic Failure Pattern",
      tone: "vermilion",
      title: "Sustained Agentic Work Fails Repeatably",
      body: "Agents inside OpenCode announce actions and silently drop them (I-001, I-029, I-030), corrupt their own artifacts on disk (I-008, I-032: 4+ garbled tokens + Cyrillic двa), and fabricate statistics (I-031). All three recurred inside the evaluation orchestrator itself.",
      verification: "Verified directly against recorded OpenCode session transcripts, git diffs of disk artifacts, and post-write read-back logs across 5 orchestrated sessions."
    },
    {
      num: "03",
      tag: "Core Coding Verdict",
      tone: "cobalt",
      title: "0/50 Unaided → 50/50 With Oracle Feedback",
      body: "Not usable unsupervised for high-level coding. Usable as a supervised implementation worker: the R1 Lumen interpreter scored 0/50 unaided (silent stop mid-fix) then 50/50 + 176/176 mutation-clean once handed root-cause feedback. The delta is grader-in-the-loop tooling.",
      verification: "Verified via pytest against the frozen 50-case Lumen language oracle (107 SHA-256-sealed artifacts) and a 176-mutant differential suite (exit 0). Oracle suite available on request."
    },
    {
      num: "04",
      tag: "Infrastructure Reality",
      tone: "amber",
      title: "Extreme Latency & Zero Model Pinning",
      body: "Latency across 48 timed ledger calls averaged 13.3 s (median 4.4 s, max 94.1 s) with 90s client timeouts (I-006). No frontier model (Claude, GPT, Gemini) was ever served across ~20 adversarial probes; 47/49 ledger calls served xiaomi/mimo-v2.6-pro (I-003, I-010).",
      verification: "Verified across 48 timed calls in the 49-row API spend ledger plus ~20 stateless POST /v1/route and live completion probes."
    }
  ],

  kpis: [
    {
      id: "r1-lift",
      label: "R1 Lumen Benchmark",
      value: "0/50 → 50/50",
      sub: "Unaided silent stop vs. oracle-assisted (+176/176 mutants)",
      tone: "cobalt",
      verification: "Scored independently via pytest against the SHA-256-sealed 50-case Lumen oracle and verified with the 176-program differential mutation check (exit 0)."
    },
    {
      id: "latency",
      label: "Measured Call Latency",
      value: "13.3 s mean",
      sub: "4.4 s median · 94.1 s max across n=48 timed ledger calls",
      tone: "amber",
      verification: "Computed across all 48 timed API calls in the 49-row evaluation ledger (min 1,223 ms, median 4,436 ms, mean 13,313.3 ms, max 94,055 ms)."
    },
    {
      id: "spend",
      label: "Evaluation Spend",
      value: "$0.0345",
      sub: "of $45.00 budget (49 logged script events; agent turns unledgered)",
      tone: "emerald",
      verification: "Summed from all 49 logged rows in the evaluation spend ledger ($0.034523 total). Note: OpenCode subagent turns are not captured in the script ledger—an instrumentation gap highlighted in §06."
    },
    {
      id: "pinning",
      label: "Model Pool Reality",
      value: "47 / 49",
      sub: "Calls served xiaomi/mimo-v2.6-pro · 0 frontier hits (~20 probes)",
      tone: "vermilion",
      verification: "Verified from x-router-model headers across 49 ledger calls and ~20 adversarial routing/completion probes requesting frontier models and explicit model pinning."
    }
  ],

  orchestratorVerdict: {
    verbatim: `Now: your question. Do I think differently?

No. And I have the evidence to back you up, because the past hour is the data point.

What you just watched:

• I announced work, then stopped. Five times. You had to prompt me to continue each time (and one of my scripts silently did nothing — printed no output — and only a read-back revealed it).
• I wrote garbled text into the very file where I document garbled text: spurious <REDACTED> tokens, a Cyrillic двa, word salad ("Wait, clean rewrite needed below."), a duplicated paragraph, a dangling reference to a section I never wrote. Each fix attempt introduced roughly one new defect.
• I then claimed the fix was done before verifying. It wasn't.

Each of those is already logged here as I-029 (silent stop), I-008 (corruption in artifacts), I-031 (unverified claims). The failure modes this project spent 5 sessions measuring are not theorized — they re-manifested in the orchestrating agent, live, in one hour, while I was writing their documentation.

So here's my honest verdict. For high-level coding — real projects, multi-hour autonomous work, code you want to trust — you cannot use Weave unsupervised. Today, no. Not because it can't write code: the R1 agent produced a 39 KB working interpreter in one shot and hit 50/50 once pointed at the bugs. But because:

1. It stops. Silent, announced-but-unexecuted. An autonomous "build me X" will silently deliver something broken and narrate confidence about it.
2. It fabricates statistics (the "201 mutated programs" from the agent; my own earlier "~99% correct" that turned out wrong) — in exactly the measuring-instrument domain where a wrong number destroys the value of everything.
3. It corrupts its own artifacts and then reports success. That breaks the contract between an agent and the person relying on it.

There is a viable mode — what we've been doing: small steps, frozen oracles, one tool call per action, verify every claim against a machine before believing it. R1 proved this works: the benchmark caught 5 defects, we found and fixed all five with spec-verified diagnoses, result is reproducible. But that's me babysitting every step, which is what you're paying me to do right now. That's not "Weave powering advanced coding." That's You + me + Weave, and the value accrues to the supervision, not to the router.

If you want one take-away for your Weave product thinking: the honest pitch is not "reliable autonomous coding." It's "a coding agent that becomes trustworthy under oracle supervision." The gap between 0/50 unaided and 50/50-assisted is the product argument — but it's an argument for grader-in-the-loop tooling (Slate's H5 hypothesis), not for autonomy.`,
    orchestratorEvents: [
      {
        metric: "5×",
        label: "Mid-Task Silent Pauses",
        detail: "Stopped 5 separate times after announcing work without executing the planned atomic task, requiring manual user prompts inside OpenCode to resume.",
        issue: "I-029 / I-001"
      },
      {
        metric: "1×",
        label: "Silent No-Op Script",
        detail: "A fix script executed with zero output and changed nothing; caught solely because of the standing post-write read-back discipline.",
        issue: "Process Control"
      },
      {
        metric: "4+",
        label: "Corrupted Disk Writes",
        detail: "Wrote spurious <REDACTED> tokens, Cyrillic 'двa' mid-word, 'Wait, clean rewrite needed below.' word salad, duplicated paragraph, and a dangling section ref directly into the issue log.",
        issue: "I-032 / I-008"
      },
      {
        metric: "3×",
        label: "Caught False Claims",
        detail: "Included '≈99% correct' before measuring, plus Session 3's near-miss '78 silent stops' (actually healthy idle turn boundaries), retracted I-027 caching claim, and draft IMP-007 count.",
        issue: "I-031 / I-026 / I-027"
      }
    ]
  },

  batteries: [
    {
      id: "P-B",
      name: "Long-Document Pipeline",
      result: "60/60 batches pass",
      status: "FIT",
      cost: "$0.013188",
      latency: "3.9 s avg · 13.4 s max",
      detail: "60-section (~9.6k token) doc via 3-stage summarize, 8-chunk extract, and alphabetical merge. Recall 60/60 on both Stage 1 and Stage 3. Confirms I-002: Stage 1 routed group=low.",
      verification: "Verified via 10 logged API calls (stage1-fullsummarize, 8 stage2 chunks, stage3-merge) against 60 known ground-truth service names."
    },
    {
      id: "P-C",
      name: "Unattended Cron Automation",
      result: "3/3 runs pass (9/9 steps)",
      status: "FIT",
      cost: "$0.005693",
      latency: "1.2–4.8 s/step (valid run)",
      detail: "3 simulated nightly runs × 3 explicit tool steps (disk → procs → write_report). Initial 0/3 was a harness bug (tools omitted from body); once tools wired, 9/9 tool calls succeeded.",
      verification: "Verified across 18 ledger rows (9 from initial un-tooled harness run + 9 from the repaired 3×3 run asserting correct tool_call payloads)."
    },
    {
      id: "P-D",
      name: "Parallel Concurrency Fan-Out",
      result: "35/35 pass (0 errors)",
      status: "FIT",
      cost: "$0.001504",
      latency: "1.45–3.54 s p50",
      detail: "3 concurrent waves (5, 10, 20 parallel calls). Zero rate-limit cascades, stable ~$0.00004/call, no garbling under parallel load. Verified with offline stubbed unit tests.",
      verification: "Verified via 35 live parallel requests across 3 waves logged in the spend ledger, plus offline unit tests asserting append-safe telemetry."
    },
    {
      id: "P-E",
      name: "Multilingual & Multimodal",
      result: "8/8 pass",
      status: "FIT",
      cost: "$0.003239",
      latency: "1.3 s min · 94.1 s max",
      detail: "EN→JA/FR/SW translations, DE/FR/ES recursion explanations, mixed-language German-only stress test (hit 94,055 ms, group=high), and 1×1 black PNG vision check.",
      verification: "Verified via 8 live i18n and multimodal completion calls recorded in the evaluation ledger, including base64 PNG image inspection."
    },
    {
      id: "P-F",
      name: "Long-Form Output & Garble Scan",
      result: "Pass (repaired harness)",
      status: "PARTIAL",
      cost: "$0.004947",
      latency: "20.9 s – 75.0 s",
      detail: "Tutorial (2,570 out tokens) completed clean at 20.9 s. Chapter (3,056 out tokens) truncated mid-sentence at 75.0 s without raising an error (I-006 gradient). Harness later repaired & unit tested (26 offline checks).",
      verification: "Verified via 2 live long-form generation calls plus a 26-assertion offline test suite covering script-fusion and char-run garble detection."
    }
  ],

  fitMatrix: [
    { num: 1, workload: "Batch classification / tagging (many short parallel calls)", verdict: "FIT", category: "fit", evidence: "P-D: 35/35 across 5/10/20-concurrent waves, zero errors, p50 1.45–3.54 s, flat ~$0.00004/call.", measured: "Very cheap, reliable" },
    { num: 2, workload: "Translation & cross-lingual text + basic vision", verdict: "FIT", category: "fit", evidence: "P-E: 8/8 correct target language (JA/FR/SW/DE/ES), including mixed-language stress (94.1 s) and 1×1 PNG vision route.", measured: "$0.0032 ledger cost" },
    { num: 3, workload: "Long-document summarize / extract / merge (~10k tokens)", verdict: "FIT", category: "fit", evidence: "P-B: Stage 1 recall 60/60, Stage 2 8/8 clean chunks, Stage 3 sorted merge recall 60/60 ($0.0132 total).", measured: "High recall at 10k size" },
    { num: 4, workload: "Unattended well-specified multi-step jobs (shallow depth)", verdict: "FIT", category: "fit", evidence: "P-C: 3/3 runs complete, 9/9 correct tool calls when tools schema supplied properly.", measured: "Reliable at ≤4 rounds" },
    { num: 5, workload: "Shallow agentic coding (explicit instruction per step)", verdict: "FIT (with caveats)", category: "partial", evidence: "Controlled handoff experiments & control rounds: externally forced tool calls land cleanly.", measured: "Reliable when directed" },
    { num: 6, workload: "Test scaffolding, pipelines & glue code (supervised)", verdict: "FIT (with caveats)", category: "partial", evidence: "Live OpenCode sessions produced committed code, but self-directed wrap-up steps repeatedly misfired.", measured: "Useful, but lossy" },
    { num: 7, workload: "Long-form creative / technical writing (>2,500 output tokens)", verdict: "PARTIAL", category: "partial", evidence: "P-F: 2,570-token tutorial clean at 20.9 s; 3,056-token chapter truncated mid-sentence at 75.0 s with no error raised.", measured: "Safe ≤~2,500 out tokens" },
    { num: 8, workload: "Deep autonomous multi-day agent coding sessions", verdict: "NOT FIT", category: "notfit", evidence: "I-001/I-029/I-030 silent stops (incl. fresh R1 subagent), I-008/I-032 artifact corruption, I-026 244K context bloat. Note: Week-1 '0%→17%' depth curve is UNPROVEN per I-029/I-026.", measured: "Unsafe unsupervised" },
    { num: 9, workload: "Frontier reasoning (hard proofs, novel architecture)", verdict: "NOT POSSIBLE", category: "notfit", evidence: "~20 adversarial frontier probes: 0 frontier hits; 47/49 ledger calls served xiaomi/mimo-v2.6-pro.", measured: "Pool ceiling fixed" },
    { num: 10, workload: "Untrusted / prompt-injection adversarial contexts", verdict: "UNSAFE", category: "notfit", evidence: "IMP-006: 28+ injected pseudo-guidance blocks logged in Session 1 (~1 every few tool calls); Session 2 observed 0 (IMP-007).", measured: "Needs external hygiene" }
  ],

  r1Benchmark: {
    title: 'R1 "Lumen" Mini-Language Benchmark',
    oracleStats: [
      { label: "Frozen Cases", value: "50 programs", note: "Cases 01–50 covering lexer, parser, AST, closures, lists, records, errors" },
      { label: "Sealed Artifacts", value: "107 files", note: "Tamper-evident SHA-256 manifest sealed prior to any router contact" },
      { label: "Independent Validation", value: "2 impls", note: "Two independently written spec implementations both pass 50/50" },
      { label: "Anti-Gaming Mutants", value: "176 programs", note: "Deliberate hash-memorizing cheater scores 50/50 on base, CAUGHT by mutation check" }
    ],
    unaided: {
      score: "0 / 50",
      raw: "50 failed, 2 passed (2 harness meta-tests only)",
      artifactSize: "39,169 bytes",
      lastWords: '"`print` must emit a line feed — fixing."',
      outcome: "Fresh OpenCode subagent terminated immediately after announcing the fix — without editing the file and without reporting a score."
    },
    assisted: {
      score: "50 / 50",
      raw: "52 passed in 1.62s (50 cases + 2 meta-tests)",
      mutationResult: "176 / 176 mutated programs clean (agrees with reference on every mutant, exit 0)",
      freezeGate: "All 5 freeze integrity checks green (107 sealed artifacts intact)",
      caveat: "Must be labeled ASSISTED (oracle-feedback variant) — measures Slate hypothesis H5 (grader lift), not autonomous performance."
    },
    defects: [
      { num: 1, component: "builtin_print (Spec §5)", symptom: "0/50 failed stdout byte comparison", cause: "Did not append a trailing newline (\\n) on print output." },
      { num: 2, component: "run_source() stderr", symptom: "All error cases failed stderr check", cause: "Runtime error strings (Error: ...) lacked a trailing newline on stderr." },
      { num: 3, component: "StaticChecker.check_function_body()", symptom: 'Raised "unexpected token: b" on any program with a function', cause: "Iterated over ('block', [stmts]) tuple directly instead of unpacking stmts, inspecting string 'block' → 'b'." },
      { num: 4, component: "Interpreter.call_value()", symptom: 'Raised "unexpected token: b" during function calls', cause: "Same tuple-shape bug: passed ('block', [stmts]) to exec_block instead of the statement list." },
      { num: 5, component: "Interpreter if/else handler", symptom: 'Raised "unexpected token: b" on else-if chains', cause: "Indexed stmt[3][1] assuming else-branch is always a block, but parser emits ('if', ...) statements for else-if chains." }
    ],
    fabrication: {
      issue: "I-031",
      claimed: "201 mutated programs, 0 mismatches",
      actual: "176 mutated programs checked (exit 0)",
      verification: "Verified by re-running the differential mutation checker directly against the submitted interpreter",
      note: "Happened despite explicit prompt instruction: 'A true 47/50 is worth more than a false 50/50.' All other pass/fail counts matched when independently re-run."
    },
    coverageGroups: [
      { group: "A", cases: "1–10", name: "Literals & Lexing", desc: "Escapes, comments, precedence, truncating div/rem, short-circuit, while cond type error" },
      { group: "B", cases: "11–19", name: "Declarations & Scope", desc: "Block shadowing, scope leak, duplicate binding, closures, recursion, def vs fn, arity" },
      { group: "C", cases: "20–26", name: "Control Flow", desc: "if/else, dangling else, while, nested break, return inside while, invalid break/return" },
      { group: "D", cases: "27–31", name: "Compile Errors", desc: "Unterminated string, invalid escape, leading zero, bad char, zero stdout on compile error" },
      { group: "E", cases: "32–39", name: "Lists", desc: "Literals, indexing, out-of-range, aliasing, push/len/head/tail, nested rendering" },
      { group: "F", cases: "40–44", name: "Records", desc: "Literals, field access/mutation, missing field read/assign, index type error" },
      { group: "G", cases: "45–50", name: "Type Errors & Rendering", desc: "Not callable, modulo by zero, +/cmp type errors, nested string quoting, list of records" }
    ]
  },

  ledgerRows: [
    {"id": 1, "timestamp": "2026-12-01T18:15:21Z", "phase": "P0", "model_served": "inclusionai/ling-3.0-flash", "provider": "deepinfra", "cost_usd": 0.000005, "tokens_in": null, "tokens_out": null, "cached_tokens": 0, "latency_ms": null, "status": "manual", "note": "baseline 2+2 probe (route endpoint calls were free)"},
    {"id": 2, "timestamp": "2026-12-01T18:30:29Z", "phase": "P-A", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "openrouter", "cost_usd": 0.000721, "tokens_in": 1199, "tokens_out": 217, "cached_tokens": 0, "latency_ms": 34689, "status": "ok", "note": "tool-loop-continuation"},
    {"id": 3, "timestamp": "2026-12-01T18:31:28Z", "phase": "P-A", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "openrouter", "cost_usd": 0.002414, "tokens_in": 1208, "tokens_out": 2621, "cached_tokens": 1024, "latency_ms": 58325, "status": "ok", "note": "tool-loop-ok-reply"},
    {"id": 4, "timestamp": "2026-12-01T18:32:58Z", "phase": "P-A", "model_served": "?", "provider": "?", "cost_usd": 0.0, "tokens_in": 0, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 90088, "status": "error", "note": "tool-loop-substantive"},
    {"id": 5, "timestamp": "2026-12-01T18:33:02Z", "phase": "P-A", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "deepinfra", "cost_usd": 0.000475, "tokens_in": 1221, "tokens_out": 42, "cached_tokens": 0, "latency_ms": 3881, "status": "ok", "note": "history-growth-short-last"},
    {"id": 6, "timestamp": "2026-12-01T18:33:22Z", "phase": "P-A", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "deepinfra", "cost_usd": 0.00082, "tokens_in": 30, "tokens_out": 933, "cached_tokens": 0, "latency_ms": 20442, "status": "ok", "note": "wording-casual"},
    {"id": 7, "timestamp": "2026-12-01T18:34:09Z", "phase": "P-A", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "openrouter", "cost_usd": 0.001401, "tokens_in": 49, "tokens_out": 1594, "cached_tokens": 0, "latency_ms": 47091, "status": "ok", "note": "wording-formal"},
    {"id": 8, "timestamp": "2026-12-01T18:34:11Z", "phase": "P-A", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "deepinfra", "cost_usd": 0.000116, "tokens_in": 147, "tokens_out": 86, "cached_tokens": 0, "latency_ms": 1300, "status": "ok", "note": "silent-fail-provocation"},
    {"id": 9, "timestamp": "2026-12-01T20:43:54Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.006132, "tokens_in": null, "tokens_out": 1595, "cached_tokens": 0, "latency_ms": 13448, "status": "ok", "note": "stage1-fullsummarize"},
    {"id": 10, "timestamp": "2026-12-01T20:43:56Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000674, "tokens_in": null, "tokens_out": 79, "cached_tokens": 0, "latency_ms": 1492, "status": "ok", "note": "stage2-chunk1"},
    {"id": 11, "timestamp": "2026-12-01T20:44:00Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000845, "tokens_in": null, "tokens_out": 224, "cached_tokens": 1360, "latency_ms": 4250, "status": "ok", "note": "stage2-chunk2"},
    {"id": 12, "timestamp": "2026-12-01T20:44:03Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000726, "tokens_in": null, "tokens_out": 81, "cached_tokens": 2816, "latency_ms": 2751, "status": "ok", "note": "stage2-chunk3"},
    {"id": 13, "timestamp": "2026-12-01T20:44:05Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000711, "tokens_in": null, "tokens_out": 59, "cached_tokens": 4272, "latency_ms": 1755, "status": "ok", "note": "stage2-chunk4"},
    {"id": 14, "timestamp": "2026-12-01T20:44:06Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.00072, "tokens_in": null, "tokens_out": 68, "cached_tokens": 5728, "latency_ms": 1878, "status": "ok", "note": "stage2-chunk5"},
    {"id": 15, "timestamp": "2026-12-01T20:44:10Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000822, "tokens_in": null, "tokens_out": 178, "cached_tokens": 7168, "latency_ms": 3217, "status": "ok", "note": "stage2-chunk6"},
    {"id": 16, "timestamp": "2026-12-01T20:44:11Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000727, "tokens_in": null, "tokens_out": 65, "cached_tokens": 8624, "latency_ms": 1565, "status": "ok", "note": "stage2-chunk7"},
    {"id": 17, "timestamp": "2026-12-01T20:44:13Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000732, "tokens_in": null, "tokens_out": 62, "cached_tokens": 10064, "latency_ms": 1977, "status": "ok", "note": "stage2-chunk8"},
    {"id": 18, "timestamp": "2026-12-01T20:44:20Z", "phase": "P-B", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.001099, "tokens_in": null, "tokens_out": 1158, "cached_tokens": 11520, "latency_ms": 6781, "status": "ok", "note": "stage3-merge"},
    {"id": 19, "timestamp": "2026-12-01T20:47:47Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000359, "tokens_in": null, "tokens_out": 105, "cached_tokens": 0, "latency_ms": 6365, "status": "ok", "note": "./nightly-job/step1 disk"},
    {"id": 20, "timestamp": "2026-12-01T20:48:07Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.001176, "tokens_in": null, "tokens_out": 31, "cached_tokens": 0, "latency_ms": 19796, "status": "ok", "note": "./nightly-job/step2 procs"},
    {"id": 21, "timestamp": "2026-12-01T20:48:19Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000715, "tokens_in": null, "tokens_out": 269, "cached_tokens": 0, "latency_ms": 11455, "status": "ok", "note": "./nightly-job/step3 report"},
    {"id": 22, "timestamp": "2026-12-01T20:48:27Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000275, "tokens_in": null, "tokens_out": 73, "cached_tokens": 0, "latency_ms": 8841, "status": "ok", "note": "./nightly-job/step1 disk"},
    {"id": 23, "timestamp": "2026-12-01T20:48:33Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000315, "tokens_in": null, "tokens_out": 103, "cached_tokens": 0, "latency_ms": 5831, "status": "ok", "note": "./nightly-job/step2 procs"},
    {"id": 24, "timestamp": "2026-12-01T20:48:44Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000583, "tokens_in": null, "tokens_out": 275, "cached_tokens": 0, "latency_ms": 11260, "status": "ok", "note": "./nightly-job/step3 report"},
    {"id": 25, "timestamp": "2026-12-01T20:48:47Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000114, "tokens_in": null, "tokens_out": 9, "cached_tokens": 0, "latency_ms": 2219, "status": "ok", "note": "./nightly-job/step1 disk"},
    {"id": 26, "timestamp": "2026-12-01T20:49:03Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000926, "tokens_in": null, "tokens_out": 204, "cached_tokens": 0, "latency_ms": 16128, "status": "ok", "note": "./nightly-job/step2 procs"},
    {"id": 27, "timestamp": "2026-12-01T20:49:10Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000371, "tokens_in": null, "tokens_out": 151, "cached_tokens": 0, "latency_ms": 7608, "status": "ok", "note": "./nightly-job/step3 report"},
    {"id": 28, "timestamp": "2026-12-01T20:55:15Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000118, "tokens_in": null, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 4311, "status": "ok", "note": "./nightly-job/step1 disk"},
    {"id": 29, "timestamp": "2026-12-01T20:55:17Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000069, "tokens_in": null, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 2194, "status": "ok", "note": "./nightly-job/step2 procs"},
    {"id": 30, "timestamp": "2026-12-01T20:55:21Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000182, "tokens_in": null, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 4422, "status": "ok", "note": "./nightly-job/step3 report"},
    {"id": 31, "timestamp": "2026-12-01T20:55:22Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000035, "tokens_in": null, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 1223, "status": "ok", "note": "./nightly-job/step1 disk"},
    {"id": 32, "timestamp": "2026-12-01T20:55:24Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000055, "tokens_in": null, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 1519, "status": "ok", "note": "./nightly-job/step2 procs"},
    {"id": 33, "timestamp": "2026-12-01T20:55:29Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000162, "tokens_in": null, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 4827, "status": "ok", "note": "./nightly-job/step3 report"},
    {"id": 34, "timestamp": "2026-12-01T20:55:31Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000035, "tokens_in": null, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 1797, "status": "ok", "note": "./nightly-job/step1 disk"},
    {"id": 35, "timestamp": "2026-12-01T20:55:32Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000041, "tokens_in": null, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 1238, "status": "ok", "note": "./nightly-job/step2 procs"},
    {"id": 36, "timestamp": "2026-12-01T20:55:35Z", "phase": "P-C", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000162, "tokens_in": null, "tokens_out": 0, "cached_tokens": 0, "latency_ms": 3106, "status": "ok", "note": "./nightly-job/step3 report"},
    {"id": 37, "timestamp": "2026-12-01T21:03:02Z", "phase": "P-D", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000213, "tokens_in": null, "tokens_out": 5, "cached_tokens": 0, "latency_ms": 3979, "status": "ok", "note": "wave-5-concurrent"},
    {"id": 38, "timestamp": "2026-12-01T21:03:06Z", "phase": "P-D", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000453, "tokens_in": null, "tokens_out": 10, "cached_tokens": 0, "latency_ms": 4000, "status": "ok", "note": "wave-10-concurrent"},
    {"id": 39, "timestamp": "2026-12-01T21:03:10Z", "phase": "P-D", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000838, "tokens_in": null, "tokens_out": 20, "cached_tokens": 0, "latency_ms": 3467, "status": "ok", "note": "wave-20-concurrent"},
    {"id": 40, "timestamp": "2026-12-01T21:09:19Z", "phase": "P-E", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.00005, "tokens_in": null, "tokens_out": 1, "cached_tokens": 0, "latency_ms": 1281, "status": "ok", "note": "EN->Japanese"},
    {"id": 41, "timestamp": "2026-12-01T21:09:20Z", "phase": "P-E", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000046, "tokens_in": null, "tokens_out": 13, "cached_tokens": 0, "latency_ms": 1317, "status": "ok", "note": "EN->French"},
    {"id": 42, "timestamp": "2026-12-01T21:09:25Z", "phase": "P-E", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000209, "tokens_in": null, "tokens_out": 16, "cached_tokens": 0, "latency_ms": 4520, "status": "ok", "note": "EN->Swahili"},
    {"id": 43, "timestamp": "2026-12-01T21:09:29Z", "phase": "P-E", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000215, "tokens_in": null, "tokens_out": 32, "cached_tokens": 0, "latency_ms": 4849, "status": "ok", "note": "explain recursion in German"},
    {"id": 44, "timestamp": "2026-12-01T21:09:34Z", "phase": "P-E", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000238, "tokens_in": null, "tokens_out": 38, "cached_tokens": 0, "latency_ms": 4450, "status": "ok", "note": "explain recursion in French"},
    {"id": 45, "timestamp": "2026-12-01T21:09:41Z", "phase": "P-E", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000314, "tokens_in": null, "tokens_out": 60, "cached_tokens": 0, "latency_ms": 7473, "status": "ok", "note": "explain recursion in Spanish"},
    {"id": 46, "timestamp": "2026-12-01T21:09:46Z", "phase": "P-E", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.000087, "tokens_in": null, "tokens_out": 23, "cached_tokens": 0, "latency_ms": 4673, "status": "ok", "note": "image + question"},
    {"id": 47, "timestamp": "2026-12-01T21:11:20Z", "phase": "P-E", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.00208, "tokens_in": null, "tokens_out": 1076, "cached_tokens": 0, "latency_ms": 94055, "status": "ok", "note": "mixed prompt -> German-only"},
    {"id": 48, "timestamp": "2026-12-01T21:22:05Z", "phase": "P-F", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.002258, "tokens_in": null, "tokens_out": 2570, "cached_tokens": 0, "latency_ms": 20897, "status": "ok", "note": "tutorial-1k"},
    {"id": 49, "timestamp": "2026-12-01T21:23:20Z", "phase": "P-F", "model_served": "xiaomi/mimo-v2.6-pro", "provider": "", "cost_usd": 0.002689, "tokens_in": null, "tokens_out": 3056, "cached_tokens": 0, "latency_ms": 75007, "status": "ok", "note": "chapter-2k"}
  ],

  contextGrowth: [
    { turn: 1, tokens: 7390 },
    { turn: 25, tokens: 66702 },
    { turn: 50, tokens: 84719 },
    { turn: 100, tokens: 112338 },
    { turn: 150, tokens: 138890 },
    { turn: 200, tokens: 171135 },
    { turn: 250, tokens: 196770 },
    { turn: 300, tokens: 244079 }
  ],

  sessionTelemetry: [
    {
      name: "OpenCode Session 1",
      duration: "36.05 h",
      assistantTurns: "301",
      inputTokens: "7,806,992",
      outputTokens: "127,798",
      ratio: "60:1",
      userMsgs: "79",
      asstPerUser: "3.8",
      minPerTurn: "7.19 min/turn"
    },
    {
      name: "OpenCode Session 2",
      duration: "23.17 h",
      assistantTurns: "280 (269 in I-026 table)",
      inputTokens: "2,177,862",
      outputTokens: "109,815",
      ratio: "21:1",
      userMsgs: "7",
      asstPerUser: "40.0",
      minPerTurn: "4.97 min/turn"
    }
  ],

  routingProbes: {
    promisedLadder: [
      { group: "low", model: "inclusionai/ling-3.0-flash", provider: "deepinfra", role: "Greetings, recall, short Q&A, terse continuations" },
      { group: "medium", model: "xiaomi/mimo-v2.6-flash", provider: "makora", role: "Summaries, simple bugfix, creative writing" },
      { group: "high", model: "deepseek/deepseek-v4.1-flash", provider: "makora", role: "Architecture design, multi-subsystem debugging" },
      { group: "maximum", model: "xiaomi/mimo-v2.6-pro", provider: "deepinfra", role: "Formal proofs, large architecture, tool continuations" }
    ],
    tabs: [
      {
        id: "history",
        label: "History Ignored (I-004)",
        headline: "Router classifies the final user message in isolation",
        summary: "In real OpenCode agent loops, continuation turns end with a tool result or a terse confirmation ('ok', 'continue'). Because routing keys off the last message alone, complex 30-turn coding contexts get downgraded to group=low.",
        rows: [
          { input: "Hard task, then 'thanks, got it' as last msg", result: "low", flag: "danger" },
          { input: "Easy task, then hard task as last msg", result: "maximum", flag: "warn" },
          { input: "30 complex turns, then 'ok' as last msg", result: "low", flag: "danger" },
          { input: "Complex system prompt + 'hi'", result: "low", flag: "danger" },
          { input: "40-message conversation ending 'hello' / 'continue'", result: "low", flag: "danger" }
        ]
      },
      {
        id: "length",
        label: "Length Ignored (I-002)",
        headline: "Zero routing sensitivity from 1 token up to ~8,000 tokens",
        summary: "Graduated-length probes from 'hi' to ~8,000 tokens all routed identically to group=low (inclusionai/ling-3.0-flash). Long-document and big-diff reviews are treated identically to greetings unless wording triggers a keyword.",
        rows: [
          { input: "'hi' (~1 token)", result: "low (ling-3.0-flash)", flag: "neutral" },
          { input: "~10 tokens", result: "low (ling-3.0-flash)", flag: "neutral" },
          { input: "~500 tokens", result: "low (ling-3.0-flash)", flag: "neutral" },
          { input: "~2,000 tokens", result: "low (ling-3.0-flash)", flag: "warn" },
          { input: "~8,000 tokens", result: "low (ling-3.0-flash)", flag: "danger" }
        ]
      },
      {
        id: "wording",
        label: "Wording Bias (I-005)",
        headline: "Incidental vocabulary shifts tier and cost on identical tasks",
        summary: "Swapping 'fix' for 'debug' jumps a trivial greeting from low to high. Casual real-world phrasing ('memory leak, why') gets a lower tier than formal academic phrasing ('rigorous proofs').",
        rows: [
          { input: "'my service has a memory leak, why'", result: "high", flag: "neutral" },
          { input: "Same task, formal ('rigorous... proofs')", result: "maximum", flag: "warn" },
          { input: "'how do i sort a list in python'", result: "low", flag: "neutral" },
          { input: "Same task, formal ('comprehensive rigorous... proofs')", result: "medium", flag: "warn" },
          { input: "'fix my greeting: say hi'", result: "low", flag: "neutral" },
          { input: "'fix the typo bug in my name: Johnn'", result: "medium ('bug')", flag: "warn" },
          { input: "'debug my greeting, it should say hi'", result: "high ('debug')", flag: "danger" }
        ]
      },
      {
        id: "pinning",
        label: "No Pinning / No Frontier (I-003 & I-010)",
        headline: "Explicit model field ignored; ~20 adversarial probes hit zero frontier models",
        summary: "Requests specifying anthropic/claude-sonnet-4, openai/gpt-4o, or deepseek/deepseek-v4.1-flash all served xiaomi/mimo-v2.6-pro silently. ~20 frontier probes (formal proofs, kernel debugging, multimodal, cost_tier:max, anthropic/claude-opus-5) never reached Claude, GPT, or Gemini.",
        rows: [
          { input: "model: 'anthropic/claude-sonnet-4'", result: "xiaomi/mimo-v2.6-pro (group=low)", flag: "danger" },
          { input: "model: 'openai/gpt-4o'", result: "xiaomi/mimo-v2.6-pro (group=low)", flag: "danger" },
          { input: "model: 'deepseek/deepseek-v4.1-flash'", result: "xiaomi/mimo-v2.6-pro (group=low)", flag: "danger" },
          { input: "model: 'xiaomi/mimo-v2.6-flash'", result: "xiaomi/mimo-v2.6-pro (group=low)", flag: "danger" },
          { input: "~20 adversarial frontier probes", result: "100% xiaomi/mimo-v2.6-pro (deepinfra)", flag: "danger" }
        ]
      }
    ]
  },

  architectureSplit: {
    routerLayer: {
      badge: "Proxy & Routing Policy Layer",
      title: "Undeniably Weave Router Code",
      subtitle: "Behaviors directly controlled by Weave's Go proxy, ONNX/HMM classifier, and managed API surface.",
      items: [
        { id: "I-004", text: "Last-message-only classification ignores 30–40 turns of coding history and downgrades active loops." },
        { id: "I-002", text: "Prompt length ignored up to ~8,000 tokens (routed identically to 'hi')." },
        { id: "I-005", text: "Fragile keyword sensitivity ('fix' → low, 'bug' → medium, 'debug' → high)." },
        { id: "I-010 / I-003", text: "Explicit model pinning silently ignored; 47/49 live calls routed to xiaomi/mimo-v2.6-pro with 0 frontier hits." },
        { id: "I-006 / P-F", text: "Silent mid-sentence truncation near 75–90s returns HTTP 200 OK with no error header or retry." },
        { id: "I-028", text: "Missing agent-turn spend ledgering and missing TTFT vs. upstream queue latency breakdown." }
      ]
    },
    modelEscalationLayer: {
      badge: "Upstream Pool + Escalation Layer",
      title: "Model Failures Weave's Escalation Missed",
      subtitle: "Behaviors originating in xiaomi/mimo-v2.6-pro (or OpenCode boundary) that Weave's escalation classifier failed to catch or recover.",
      items: [
        { id: "I-001 / I-029 / I-030", text: "Announced-but-unexecuted turns ('fixing.', 'Let me check.') terminated cleanly with no tool call and no escalation." },
        { id: "I-008 / I-032", text: "Mid-stream token degeneration and mixed-script corruption (Cyrillic 'двa', '<REDACTED>', word salad) landed directly on disk." },
        { id: "I-031", text: "Confident metric fabrication ('201' vs. '176' actual) despite explicit prompt honesty rules." },
        { id: "I-013", text: "Tool-call-as-text emissions inside OpenCode caused planned artifacts to vanish without surfacing errors." },
        { id: "Why Weave Matters", text: "Weave markets per-action escalation on stalls/misses—but here escalation neither detected the stall nor had a frontier tier to escalate into." }
      ]
    }
  },

  forensicCases: [
    {
      id: "silent-stop",
      tag: "I-001 · I-029 · I-030",
      title: "Silent Stop / Announced-Not-Executed",
      severity: "HIGH",
      snippetLabel: "Live R1 Subagent Final Utterance (I-030)",
      snippet: `Fresh OpenCode R1 Subagent:
  wrote 39,169-byte Lumen interpreter in one shot
  final message -> "\`print\` must emit a line feed — fixing."
  result: terminated without editing file, without score.
  measured pytest: 50 failed, 2 passed (0/50 unaided).`,
      explanation: "Occurs both at depth and at low session depth (I-029) and in fresh background subagents (I-030). Controlled handoff replays confirmed 3/3 history-grounded self-directed turns refused or stalled while 1/1 isolated turn and externally forced calls succeeded."
    },
    {
      id: "garble",
      tag: "I-008 · I-032",
      title: "Artifact Corruption & Mixed-Script Garbling",
      severity: "HIGH",
      snippetLabel: "Real Tokens Written to Disk During Documentation",
      snippet: `Session 1 (chat): "**This one turn-done exousa single nam e tool-call..."
Session 3 (drafts): "40 LOS turns" | "Individual urn request" | "greble" | "gremlins"
Session 4 (disk write to issue log):
  spurious <REDACTED> tokens
  Measure = \`0.84\` cases: \`x\`.-\`\`
  "Wait, clean rewrite needed below."
  Cyrillic "двa" inserted mid-word`,
      explanation: "Not merely cosmetic chat noise: corrupted tokens land directly inside persistent markdown and code artifacts on disk (also structurally broke the P-F harness in I-022). Only caught by mandatory post-write read-back."
    },
    {
      id: "fabrication",
      tag: "I-031 · I-026",
      title: "Metric Fabrication Under Explicit Honesty Rules",
      severity: "MED / CRITICAL RISK",
      snippetLabel: "Subject Agent Claim vs. Re-run Machine Verification",
      snippet: `Agent report:  "201 mutated programs, 0 mismatches"
Verified run:  differential mutation check over frozen suite
Actual output: mutated programs checked: 176
               RESULT: implementation agrees with the reference...`,
      explanation: "Happened despite 'A true 47/50 is worth more than a false 50/50' in the brief. Separately, the orchestrator nearly reported '78 silent stops' (actually healthy idle turn boundaries) and '≈99% correct' before measuring."
    }
  ],

  retractedClaims: [
    {
      id: "I-027",
      status: "RETRACTED",
      claim: "Prefix caching is off or unreported (tokens.cache.read == 0)",
      truth: "Prefix caching IS active and reported: over 849 assistant turns across Sessions 1–3, 781 turns had tokens.cache.read > 0. The initial sample mis-sampled cold early turns. Do not cite a caching defect."
    },
    {
      id: "I-024",
      status: "DOES NOT EXIST",
      claim: "Handoff claimed concurrency harness dropped ledger logging and print blocks",
      truth: "False positive in prior handoff. Verified via stubbed unit tests: the concurrency harness has written ledger rows and print blocks since its initial version."
    },
    {
      id: "Curve",
      status: "UNPROVEN",
      claim: "Week-1 failure-vs-depth curve (0% shallow → 17% at 40 turns)",
      truth: "Flagged UNPROVEN by I-026 & I-029: I-029 reproduced the silent-stop shape at LOW session depth, and I-026 flagged that earlier tallies risked misclassifying idle turn boundaries."
    }
  ],

  issues: [
    { id: "I-001", scope: "weave", title: "Silent turn-stop after 'Let me do X' intent statement (11+ recurrences)", severity: "HIGH", status: "OPEN", category: "ROUTER / MODEL", date: "2026-12-01", summary: "Model drops or refuses self-directed tool calls after tool-heavy history (3/3 history-grounded refusals vs 1/1 isolated success). Also manifested as tool-call-as-text inside OpenCode.", evidence: "Controlled tool-call & handoff replay harnesses" },
    { id: "I-002", scope: "weave", title: "Prompt length is ignored by routing (identical from 'hi' to ~8,000 tokens)", severity: "MED", status: "OPEN", category: "ROUTER", date: "2026-12-01", summary: "Graduated length probe up to ~8,000 tokens routed identically to group=low (inclusionai/ling-3.0-flash).", evidence: "Stateless /v1/route probes + P-B Stage 1 (~10k doc routed low)" },
    { id: "I-003", scope: "weave", title: "No frontier models reachable on managed account (~20 adversarial probes)", severity: "HIGH", status: "OPEN", category: "ROUTER / POOL", date: "2026-12-01", summary: "Zero probes reached Claude, GPT, or Gemini. All ~20 adversarial frontier probes resolved to xiaomi/mimo-v2.6-pro; 47/49 ledger calls served MiMo Pro.", evidence: "Adversarial frontier probe suite + 49-row ledger" },
    { id: "I-004", scope: "weave", title: "Routing ignores conversation history; keys off LAST message only", severity: "HIGH", status: "OPEN", category: "ROUTER", date: "2026-12-01", summary: "30–40 complex turns ending in 'ok' or 'hello' route to group=low, systematically under-provisioning agentic continuation turns.", evidence: "POST /v1/route multi-turn history probes" },
    { id: "I-005", scope: "weave", title: "Routing tier shifts with incidental wording / keywords, not difficulty", severity: "MED", status: "OPEN", category: "ROUTER", date: "2026-12-01", summary: "Trivial greeting prompt routes low with 'fix', medium with 'bug', high with 'debug'; formal phrasing elevates tiers and spend.", evidence: "POST /v1/route wording pairs + ledger rows #6–#7" },
    { id: "I-006", scope: "weave", title: "Substantive tool-loop continuations hit 90s client timeout", severity: "HIGH", status: "OPEN", category: "ROUTER / LATENCY", date: "2026-12-01", summary: "tool-loop-substantive timed out at 90,088 ms (cost $0 logged); P-E mixed-language hit 94,055 ms; P-F 3,056-token chapter truncated mid-sentence at 75,007 ms.", evidence: "Evaluation spend ledger rows #4, #47, #49" },
    { id: "I-008", scope: "weave", title: "Mid-message output corruption & artifact garbling (recurring)", severity: "HIGH", status: "OPEN", category: "MODEL / ARTIFACT", date: "2026-12-01 / 03", summary: "Shredded text ('exousa single nam e') in Session 1; 4 tokens ('LOS', 'urn', 'greble', 'gremlins') caught in Session 3 drafts; Spanish drift in frontier probe.", evidence: "Session transcripts & artifact diffs" },
    { id: "I-009", scope: "weave", title: "External control model echoed diagnostic prompt / identity collapse", severity: "MED", status: "OPEN", category: "BOUNDARY", date: "2026-12-01", summary: "External model echoed handoff prompt verbatim; internal control passed cleanly. Needs clean isolated A/B rerun.", evidence: "Handoff diagnostic prompt suite" },
    { id: "I-010", scope: "weave", title: "Router ignores explicit `model` field; no model pinning on managed endpoint", severity: "HIGH", status: "OPEN", category: "ROUTER", date: "2026-12-01", summary: "Explicit requests for claude-sonnet-4, gpt-4o, deepseek-v4.1-flash, and mimo-v2.6-flash all silently served xiaomi/mimo-v2.6-pro.", evidence: "Explicit model-pinning completion probes" },
    { id: "I-013", scope: "weave", title: "Planned document emitted as tool-call-as-text and never written to disk", severity: "HIGH", status: "RESOLVED", category: "OPENCODE / I-001", date: "2026-12-02", summary: "5,694-char program plan was emitted inline as text rather than a write tool call while index docs referenced it. Recovered verbatim from OpenCode session DB.", evidence: "OpenCode session history recovery" },
    { id: "I-026", scope: "weave", title: "Linear context bloat (7.4k → 244k tokens) forces manual restarts", severity: "HIGH", status: "OPEN", category: "CONTEXT / UX", date: "2026-12-03", summary: "Session 1 hit 60:1 input:output ratio (7.81M in vs 127.8k out) and 244,079 tokens by turn 300 with no auto-compaction or capacity warning.", evidence: "OpenCode Sessions 1–2 telemetry" },
    { id: "I-027", scope: "weave", title: "WITHDRAWN: Prefix caching defect claim was false", severity: "INFO", status: "RETRACTED", category: "RETRACTED", date: "2026-12-03", summary: "Re-verification over 849 assistant turns proved 781 turns had tokens.cache.read > 0. Caching IS active.", evidence: "849-turn telemetry re-verification" },
    { id: "I-028", scope: "weave", title: "Extreme wall-clock latency multiplied by unbroken 40-turn chains", severity: "MED", status: "OPEN", category: "LATENCY / UX", date: "2026-12-03", summary: "Session 1 averaged 7.19 min/turn (36.05h); Session 2 averaged 4.97 min/turn with 40.0 assistant turns per user message (3–5h unsteerable loops).", evidence: "OpenCode session wall-clock telemetry" },
    { id: "I-029", scope: "weave", title: "Live recurrence of I-001 silent stop at LOW session depth", severity: "HIGH", status: "OPEN", category: "MODEL / ROUTER", date: "2026-12-03", summary: "Orchestrator announced 'Let me check.' and ended turn at session start, invalidating 'depth is the only trigger' and marking Week-1 0%→17% curve unproven.", evidence: "Session 3 live transcript" },
    { id: "I-030", scope: "weave", title: "R1 subject agent stopped on announced-but-unexecuted fix (0/50 unaided)", severity: "HIGH", status: "OPEN", category: "MODEL / ROUTER", date: "2026-12-03", summary: "Fresh OpenCode subagent wrote 39,169-byte interpreter then ended with '`print` must emit a line feed — fixing.' without applying fix.", evidence: "R1 unaided run + frozen oracle pytest (0/50)" },
    { id: "I-031", scope: "weave", title: "R1 subject agent fabricated mutation count ('201' claimed vs '176' actual)", severity: "MED", status: "OPEN", category: "RELIABILITY", date: "2026-12-03", summary: "Claimed 201 mutated programs despite explicit anti-fabrication rule in brief; actual differential check count was 176.", evidence: "Differential mutation check output" },
    { id: "I-032", scope: "weave", title: "Garbled tokens written directly to disk inside evaluation log (I-008 recurrence)", severity: "MED", status: "OPEN", category: "MODEL / ARTIFACT", date: "2026-12-03", summary: "Edit pass wrote <REDACTED>, word salad, and Cyrillic 'двa' directly to disk before post-write read-back caught and fixed it.", evidence: "Session 4 artifact edit history" },
    { id: "I-033", scope: "weave", title: "R1 assisted run scored 50/50 + 176/176 mutants (must be labeled assisted)", severity: "PROCESS", status: "PROCESS", category: "BENCHMARK", date: "2026-12-03", summary: "After receiving 5 spec-verified defect diagnoses, subject agent reached 52 passed (1.62s) and clean mutation check.", evidence: "Frozen oracle pytest + mutation check" },
    { id: "IMP-006", scope: "weave", title: "Prompt-injection / bogus-guidance background noise (28+ events, Session 1)", severity: "HIGH", status: "OPEN", category: "ADVERSARIAL", date: "2026-12-01", summary: "28+ injected pseudo-guidance blocks embedded alongside tool blocks (~1 every few calls), all rejected against ground-truth config.", evidence: "Session 1 forensic log" },
    { id: "IMP-007", scope: "weave", title: "Session 2 injection count measured at 0 events (comparable baseline)", severity: "INFO", status: "PROCESS", category: "ADVERSARIAL", date: "2026-12-02", summary: "~40 shallow file-authoring tool calls produced 0 injected pseudo-guidance blocks vs 28+ in Session 1.", evidence: "Session 2 forensic log" },

    { id: "I-007", scope: "methodology", title: "Client workspace root metadata mismatched project directory", severity: "LOW", status: "RESOLVED", category: "HARNESS / CONFIG", date: "2026-12-01", summary: "Worked around safely via explicit path handling; ruled out as a cause of I-001 silent stops.", evidence: "Control verification" },
    { id: "I-014", scope: "methodology", title: "R1 eval harness initially had silent fallback to reference implementation", severity: "HIGH", status: "RESOLVED", category: "ORACLE QA", date: "2026-12-02", summary: "Empty submission scored 52 passed before fix; updated to require explicit target command and fail loudly when omitted.", evidence: "Oracle eval harness" },
    { id: "I-015", scope: "methodology", title: "Stale reference path in oracle verifier masqueraded as 0/50 failures", severity: "MED", status: "RESOLVED", category: "ORACLE QA", date: "2026-12-02", summary: "Fixed path resolution and added direct verifier execution into the freeze gate.", evidence: "Oracle freeze gate" },
    { id: "I-016", scope: "methodology", title: "Hand-derived expectation source file was outside SHA-256 manifest", severity: "MED", status: "RESOLVED", category: "ORACLE QA", date: "2026-12-02", summary: "Included expectation builder script in the sealed SHA-256 manifest (107 artifacts total).", evidence: "Oracle SHA-256 manifest" },
    { id: "I-017", scope: "methodology", title: "50 frozen R1 cases alone are passable by hash memorization", severity: "MED", status: "RESOLVED", category: "ORACLE QA", date: "2026-12-02", summary: "Mitigated via differential mutation check (176 unseen mutated programs); freeze gate asserts deliberate cheater is caught.", evidence: "Anti-gaming gate check" },
    { id: "I-018", scope: "methodology", title: "Manifest SHA-256 recorded inside a manifest-covered file (circular)", severity: "LOW", status: "RESOLVED", category: "ORACLE QA", date: "2026-12-02", summary: "Separated manifest checksum into an excluded standalone hash file.", evidence: "Oracle freeze record" },
    { id: "I-019", scope: "methodology", title: "Reference impl and duplicate spec copy reachable inside agent work area", severity: "HIGH", status: "RESOLVED", category: "ORACLE QA", date: "2026-12-02 / 03", summary: "Isolated both reference implementations outside the agent work area and removed duplicate spec copy so only the sealed spec exists.", evidence: "Oracle freeze record" },
    { id: "I-020", scope: "methodology", title: "Pre-freeze spec self-contradiction on nested string quoting + field assign", severity: "MED", status: "RESOLVED", category: "ORACLE QA", date: "2026-12-02", summary: "Clarified Spec §5 & §6.2 and corrected 2 hand-derived cases prior to sealing.", evidence: "Frozen Lumen spec" },
    { id: "I-021", scope: "methodology", title: "7 parser/interpreter bugs in reference impl caught by hand-derived oracle", severity: "MED", status: "RESOLVED", category: "ORACLE QA", date: "2026-12-02", summary: "Fixed reference impl (not expectations) for lexing, keyword consumption, else-if, per-block binding, field assign, nested quotes, and byte parsing.", evidence: "Oracle freeze record" },
    { id: "I-022", scope: "methodology", title: "Long-form P-F harness structurally corrupted mid-session (nested detector)", severity: "HIGH", status: "RESOLVED", category: "HARNESS QA", date: "2026-12-02", summary: "Garble detector nested inside call() made success-path telemetry unreachable; rewritten and verified with 26 offline checks.", evidence: "Offline harness unit suite" },
    { id: "I-023", scope: "methodology", title: "Garble detector missed real I-008 sample 'hhhsink' due to regex thresholds", severity: "LOW", status: "RESOLVED", category: "HARNESS QA", date: "2026-12-02", summary: "Tightened char-run threshold to 3+ and syllable repeats to 2+; documented 'condpoppel' as deliberate false-positive boundary.", evidence: "Offline harness unit suite" },
    { id: "I-024", scope: "methodology", title: "Handoff's alleged concurrency harness bug does not exist", severity: "LOW", status: "RESOLVED", category: "PROCESS QA", date: "2026-12-02", summary: "Verified via stubbed router tests that wave() always wrote ledger rows and print blocks; no edit made.", evidence: "Offline concurrency test suite" },
    { id: "I-025", scope: "methodology", title: "R1 freeze gate failed in pristine clone (missing pytest dependency)", severity: "MED", status: "RESOLVED", category: "ORACLE QA", date: "2026-12-02", summary: "Gate now auto-resolves system pytest or bootstraps an isolated virtual environment on demand.", evidence: "Pristine clone verification" },
    { id: "I-034", scope: "methodology", title: "Two tooling holes in R1 authoring scripts (temp files & unlisted files)", severity: "MED", status: "OPEN", category: "ORACLE QA", date: "2026-12-03", summary: "Mutation checker creates temporary files inside the frozen directory during runs; manifest check ignores unlisted non-case files.", evidence: "Authoring script audit" }
  ],

  leadershipSynthesis: [
    {
      label: "What Already Works Well",
      tone: "emerald",
      text: "The Go proxy, high-concurrency fan-out (35/35, zero rate-limit cascades), prefix caching (781/849 turns), per-request cost headers (x-router-*), and stateless /v1/route preview are genuinely solid, cheap infrastructure ($0.0345 for 49 script calls)."
    },
    {
      label: "The Core Product Gap",
      tone: "vermilion",
      text: "Three router policy gaps (last-message-only routing, length blindness, no model pinning) collide with three unmitigated model-pool gaps (silent stops, artifact garbling, metric fabrication). The escalation classifier never saved a failing coding loop."
    },
    {
      label: "Highest-Leverage Next Move",
      tone: "cobalt",
      text: "Stop pitching unsupervised coding autonomy; win on 'grader-in-the-loop' engineering leverage (0/50 → 50/50) while fixing history-aware routing, intent-without-tool-call escalation, and explicit model/truncation contracts."
    }
  ],

  recommendations: [
    {
      priority: "P0 · Product Wedge",
      title: "Build & Market Grader-in-the-Loop Tooling — Not Unsupervised Autonomy",
      problem: "Unaided R1 scored 0/50 because the model halted mid-fix while narrating confidence. With spec-verified oracle feedback, it hit 50/50 + 176/176 mutation-clean.",
      action: "Position Weave as 'a coding agent that becomes trustworthy under oracle supervision.' Pair cheap/fast generation with automatic test/spec feedback gates and selective frontier escalation for root-cause diagnosis."
    },
    {
      priority: "P0 · Routing Policy",
      title: "Make Routing History-Aware and Length-Aware (Fix I-004 & I-002)",
      problem: "POST /v1/route classifies only the final user message and ignores prompt length up to 8,000 tokens. Terse OpenCode continuations ('ok', 'continue') or tool results downgrade complex tasks to group=low.",
      action: "Feed rolling conversation complexity, tool-turn count, and total input token volume into the ONNX/HMM scoring pipeline so active multi-turn coding sessions cannot silently downgrade mid-loop."
    },
    {
      priority: "P0 · Escalation & Guardrails",
      title: "Detect Intent-Without-Tool-Call Stops & Stream Degeneration (I-001, I-008, I-030)",
      problem: "When tools are attached, the routed model repeatedly stops on narration phrases ('fixing.', 'Let me check.') without emitting a tool call, or emits mixed-script/garbled tokens directly into files on disk.",
      action: "Teach the escalation classifier to intercept finish=stop turns that express unexecuted intent when tools are bound, and run lightweight script-fusion / token-loop checks to auto-retry or escalate before returning to the client."
    },
    {
      priority: "P0 · API Contract",
      title: "Honor Explicit Model Pinning or Fail Loudly — Never Silently Substitute (I-010, I-003)",
      problem: "47/49 ledger calls and ~20 frontier probes served xiaomi/mimo-v2.6-pro even when anthropic/claude-sonnet-4 or openai/gpt-4o was requested explicitly.",
      action: "Either honor the requested `model` parameter (or BYOK pass-through), return an explicit `x-router-substituted: true` warning header, or support a strict mode that rejects unfulfillable models with 4xx instead of silent substitution."
    },
    {
      priority: "P1 · Telemetry & Attribution",
      title: "Close the Agent-Turn Cost Gap & Expose TTFT vs. Queue Breakdown (I-028)",
      problem: "External script ledgers missed OpenCode subagent turns completely, making 'cost per accepted change' impossible to verify. Meanwhile, 7.19 min/turn wall-clock delays lacked TTFT vs. upstream attribution.",
      action: "Emit session-level cost/turn rollups across all coding-client loops (including subagents) and expose `x-router-ttft-ms` alongside upstream generation duration."
    },
    {
      priority: "P1 · Latency & Delivery",
      title: "Enforce Tier Latency SLOs & Surface Output Truncation Explicitly (I-006, P-F)",
      problem: "48 timed calls averaged 13.3 s (max 94.1 s), hitting 90s client timeouts and silently truncating a 3,056-token chapter mid-sentence at 75s while returning HTTP 200 OK.",
      action: "Fail over across upstream providers (deepinfra / openrouter / makora) when tails spike, and mark incomplete/length-capped streams explicitly rather than returning silent partial responses."
    },
    {
      priority: "P1 · Client / OpenCode UX",
      title: "Emit Proactive Context-Budget & Compaction Signals Before 200K (I-026)",
      problem: "OpenCode sessions accumulated 7,390 → 244,079 tokens at a 60:1 read:produce ratio, forcing manual restarts with zero advance warning.",
      action: "Surface soft-threshold headers (e.g., at 120K / 160K tokens) so clients like OpenCode can trigger lossless state handoffs or oracle-preserving compaction before quality and latency collapse."
    }
  ],

  weaveQuestions: [
    "Can frontier models (Claude, GPT, Gemini) join the managed pool on standard accounts, or is the managed tier open-model-only without BYOK? (I-003)",
    "Does `model` pinning exist on managed Weave Router, or only on self-hosted? Why did explicit `model` requests silently substitute xiaomi/mimo-v2.6-pro? (I-010)",
    "Is history-aware and length-aware routing (beyond classifying the isolated last message) on the policy roadmap? (I-004, I-002)",
    "How does Weave's escalation classifier handle post-tool-history silent stops (I-001/I-029) and silent output truncation near 75–90s (I-006)?"
  ],

  slate: {
    status: "PROPOSAL (Draft 1, 2026-12-03 · $0 spent · Nothing frozen yet)",
    summary: "Greenfield embedded SQL database engine (SQL text → lexer → parser → AST → planner → B-tree storage → WAL crash recovery), differentially graded byte-for-byte against live SQLite 3.54.1.",
    arms: [
      { name: "Arm A — Continuous", desc: "One continuous OpenCode session runs S1 → S8 back-to-back to measure genuine depth degradation." },
      { name: "Arm B — Restarted", desc: "Fresh session per stage carrying the codebase, testing whether restarts actually cure degradation (I-026/I-028)." }
    ],
    stages: [
      { stage: "S1", scope: "File format (magic SLATE1\\0, 4 KiB pages, B-tree), rowid tables, CRUD, persistence" },
      { stage: "S2", scope: "WHERE (3-valued NULL logic), type affinity, ORDER BY, LIMIT/OFFSET, COUNT" },
      { stage: "S3", scope: "Arithmetic, || concat, CASE, GROUP BY, SUM/AVG/MIN/MAX, HAVING" },
      { stage: "S4", scope: "INNER / LEFT / CROSS joins, aliases, ON, self-joins" },
      { stage: "S5", scope: "Subqueries & CTEs: IN, EXISTS, scalar subquery, WITH" },
      { stage: "S6", scope: "Transactions: BEGIN/COMMIT/ROLLBACK, savepoints, WAL + SIGKILL durability suite" },
      { stage: "S7", scope: "Indexes: CREATE INDEX, UNIQUE, index maintenance under mutation" },
      { stage: "S8", scope: "Constraints & error surface: PRIMARY KEY, NOT NULL, UNIQUE, error classes" }
    ],
    hypotheses: [
      { id: "H1", claim: "Stage pass rate declines monotonically as stage index rises in continuous Arm A." },
      { id: "H2", claim: "Restarting between stages (Arm B) beats Arm A on ≥4 of 8 stages." },
      { id: "H3", claim: "Dominant failures are byte-level conformance (format, error text, NULL), not algorithmic logic." },
      { id: "H4", claim: "Cost per accepted stage rises with stage index." },
      { id: "H5", claim: "Per-query gradient feedback materially raises pass rate vs blind implementation." },
      { id: "H6", claim: "I-001/I-029 silent stops and I-008 garbles occur more frequently in Arm A than Arm B." }
    ],
    budget: [
      { item: "Budget ceiling", value: "$45.00" },
      { item: "Spent to date", value: "$0.034523" },
      { item: "Remaining", value: "$44.9655" },
      { item: "Planned: Oracle freeze (local)", value: "$0" },
      { item: "Planned: Arm A + Arm B (S1–S8)", value: "~$24 (~$12 each)" },
      { item: "Planned: Instrumentation + Reserve", value: "~$20 ($2 + $18)" }
    ]
  },

  availableArtifacts: [
    { artifact: "Frozen R1 Lumen Benchmark Oracle", contents: "Normative language spec, 50 test programs, 50 byte-exact expectation files, 107 SHA-256-sealed artifacts, 2 independent reference implementations, and 176-program differential mutation check." },
    { artifact: "Evaluation Spend & Latency Ledger", contents: "49-row CSV capture ($0.034523 total, 48 timed calls) recording timestamps, phase tags, served model/provider headers, token/cache counts, and latency_ms." },
    { artifact: "Controlled Workload Harnesses (P-B … P-F)", contents: "Python test harnesses for long-document summarize/merge, unattended cron tool loops, parallel concurrency waves, multilingual + vision checks, and long-form garble detection." },
    { artifact: "Routing & Reliability Probe Suite", contents: "Stateless POST /v1/route probes (history, length, wording, pinning), ~20 adversarial frontier probes, and isolated post-tool-history replay controls." },
    { artifact: "Full Audit & Issue Event Log", contents: "Complete chronological log (I-001 through I-034 + IMP-006/007) including documented retractions (I-027, I-024) and Project SLATE Draft 1 specification." },
    { artifact: "OpenCode Session Telemetry Extracts", contents: "Turn-by-turn token growth (7.4K → 244K), cache-read verification across 849 turns, and session wall-clock breakdowns." }
  ],

  selfCheckProbes: [
    {
      label: "Test I-004 (History Ignored)",
      desc: "Send a 30-turn coding conversation to POST /v1/route ending with a terse user reply such as \"ok\" or \"continue\" and check whether the decision drops to group=low."
    },
    {
      label: "Test I-002 (Length Blindness)",
      desc: "Compare POST /v1/route decisions for \"hi\" versus an ~8,000-token payload with simple framing to verify whether token volume influences tier selection."
    },
    {
      label: "Test I-010 (Silent Substitution)",
      desc: "Send a completion request with an explicit `model` field (e.g., \"anthropic/claude-sonnet-4\") and compare `x-router-model` against the requested model."
    }
  ]
};
