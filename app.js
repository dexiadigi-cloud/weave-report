(function () {
  "use strict";

  var D = window.WEAVE_REPORT_DATA;
  if (!D) return;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function tonePillClass(status) {
    var s = String(status).toUpperCase();
    if (s === "FIT" || s === "RESOLVED") return "pill-emerald";
    if (s === "NOT FIT" || s === "NOT POSSIBLE" || s === "UNSAFE" || s === "OPEN" || s === "HIGH") return "pill-vermilion";
    if (s.indexOf("PARTIAL") !== -1 || s.indexOf("CAVEAT") !== -1 || s === "RETRACTED" || s === "MED" || s === "MED-HIGH") return "pill-amber";
    if (s === "PROCESS") return "pill-cobalt";
    return "pill-neutral";
  }

  /* 1. KPI Cards & Takeaways */
  function renderHeroStats() {
    var kpiGrid = document.getElementById("kpi-grid");
    kpiGrid.innerHTML = D.kpis.map(function (k) {
      return (
        '<article class="kpi-card tone-' + esc(k.tone) + '">' +
          '<div>' +
            '<div class="kpi-label">' + esc(k.label) + '</div>' +
            '<div class="kpi-value">' + esc(k.value) + '</div>' +
            '<div class="kpi-sub">' + esc(k.sub) + '</div>' +
          '</div>' +
          '<div class="query-block">' +
            '<button type="button" class="query-toggle" data-target="q-' + esc(k.id) + '" aria-expanded="false">Verification</button>' +
            '<pre class="query-code" id="q-' + esc(k.id) + '">' + esc(k.verification) + '</pre>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    var takeGrid = document.getElementById("takeaways-grid");
    takeGrid.innerHTML = D.executiveTakeaways.map(function (t, idx) {
      var pillClass = "pill-" + t.tone;
      return (
        '<article class="takeaway-card">' +
          '<div class="takeaway-top">' +
            '<span class="takeaway-num">FINDING ' + esc(t.num) + '</span>' +
            '<span class="status-pill ' + esc(pillClass) + '">' + esc(t.tag) + '</span>' +
          '</div>' +
          '<h3>' + esc(t.title) + '</h3>' +
          '<p>' + esc(t.body) + '</p>' +
          '<div class="query-block">' +
            '<button type="button" class="query-toggle" data-target="q-take-' + idx + '" aria-expanded="false">Verification</button>' +
            '<pre class="query-code" id="q-take-' + idx + '">' + esc(t.verification) + '</pre>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  /* 2. Orchestrator Verdict & Live Events */
  function renderOrchestratorSection() {
    document.getElementById("orchestrator-quote").textContent = D.orchestratorVerdict.verbatim;

    var grid = document.getElementById("orchestrator-events");
    grid.innerHTML = D.orchestratorVerdict.orchestratorEvents.map(function (ev) {
      return (
        '<article class="orch-card">' +
          '<div class="orch-metric">' + esc(ev.metric) + '</div>' +
          '<div class="orch-label">' + esc(ev.label) + '</div>' +
          '<p class="orch-detail">' + esc(ev.detail) + '</p>' +
          '<span class="mono-pill">' + esc(ev.issue) + '</span>' +
        '</article>'
      );
    }).join("");
  }

  /* 3. Batteries & Fit/Not-Fit Matrix */
  function renderBatteries() {
    var grid = document.getElementById("batteries-grid");
    grid.innerHTML = D.batteries.map(function (b) {
      var isPartial = b.status === "PARTIAL";
      return (
        '<article class="battery-card ' + (isPartial ? "partial" : "") + '">' +
          '<div class="battery-head">' +
            '<span class="battery-id">' + esc(b.id) + '</span>' +
            '<span class="status-pill ' + tonePillClass(b.status) + '">' + esc(b.status) + '</span>' +
          '</div>' +
          '<div class="battery-name">' + esc(b.name) + '</div>' +
          '<div class="battery-result">' + esc(b.result) + '</div>' +
          '<div class="battery-meta">' + esc(b.cost) + ' · ' + esc(b.latency) + '</div>' +
          '<p class="battery-detail">' + esc(b.detail) + '</p>' +
          '<div class="query-block">' +
            '<button type="button" class="query-toggle" data-target="q-bat-' + esc(b.id) + '" aria-expanded="false">Verification</button>' +
            '<pre class="query-code" id="q-bat-' + esc(b.id) + '">' + esc(b.verification) + '</pre>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderFitMatrix(filter) {
    var tbody = document.querySelector("#fit-matrix-table tbody");
    var rows = D.fitMatrix.filter(function (row) {
      return filter === "all" || row.category === filter;
    });
    tbody.innerHTML = rows.map(function (r) {
      return (
        '<tr>' +
          '<td class="mono">' + r.num + '</td>' +
          '<td><strong>' + esc(r.workload) + '</strong></td>' +
          '<td><span class="status-pill ' + tonePillClass(r.verdict) + '">' + esc(r.verdict) + '</span></td>' +
          '<td>' + esc(r.evidence) + '</td>' +
          '<td class="mono">' + esc(r.measured) + '</td>' +
        '</tr>'
      );
    }).join("");
  }

  /* 4. R1 Lumen Section */
  function renderR1Section() {
    var r1 = D.r1Benchmark;
    document.getElementById("r1-oracle-stats").innerHTML = r1.oracleStats.map(function (s) {
      return (
        '<div class="oracle-stat">' +
          '<div class="lbl">' + esc(s.label) + '</div>' +
          '<div class="val">' + esc(s.value) + '</div>' +
          '<p>' + esc(s.note) + '</p>' +
        '</div>'
      );
    }).join("");

    var fab = r1.fabrication;
    document.getElementById("r1-fabrication-callout").innerHTML =
      '<strong>' + esc(fab.issue) + ' Metric Fabrication Caught by Verification:</strong> ' +
      'The R1 subject agent reported <code>"' + esc(fab.claimed) + '"</code>, but ' +
      esc(fab.verification.toLowerCase()) + ' showed <strong>' + esc(fab.actual) + '</strong>. ' +
      esc(fab.note);

    document.getElementById("r1-defects-list").innerHTML = r1.defects.map(function (d) {
      return (
        '<div class="defect-item">' +
          '<div class="defect-head">' +
            '<span class="defect-num">#' + d.num + '</span>' +
            '<span>' + esc(d.component) + '</span>' +
          '</div>' +
          '<p><strong>Symptom:</strong> ' + esc(d.symptom) + ' — <strong>Cause:</strong> ' + esc(d.cause) + '</p>' +
        '</div>'
      );
    }).join("");

    document.getElementById("r1-coverage-list").innerHTML = r1.coverageGroups.map(function (g) {
      return (
        '<div class="coverage-item">' +
          '<div class="coverage-head">' +
            '<span>Group ' + esc(g.group) + ' · ' + esc(g.name) + '</span>' +
            '<span class="mono-pill">Cases ' + esc(g.cases) + '</span>' +
          '</div>' +
          '<p>' + esc(g.desc) + '</p>' +
        '</div>'
      );
    }).join("");
  }

  /* 5. Latency Bar Chart (SVG) */
  function renderLatencyChart(phaseFilter) {
    var svg = document.getElementById("latency-chart");
    var tooltip = document.getElementById("latency-tooltip");
    var rows = D.ledgerRows.filter(function (r) {
      return r.latency_ms !== null && (phaseFilter === "ALL" || r.phase === phaseFilter);
    });

    var W = 860, H = 320;
    var pad = { top: 24, right: 92, bottom: 42, left: 52 };
    var cw = W - pad.left - pad.right;
    var ch = H - pad.top - pad.bottom;
    var maxMs = 100000;

    function yPos(ms) {
      return pad.top + ch - (ms / maxMs) * ch;
    }

    var yTicks = [0, 20000, 40000, 60000, 80000, 100000];
    var parts = [];

    yTicks.forEach(function (ms) {
      var y = yPos(ms);
      parts.push('<line x1="' + pad.left + '" y1="' + y + '" x2="' + (W - pad.right) + '" y2="' + y + '" stroke="#E5E3DC" stroke-width="1" />');
      parts.push('<text x="' + (pad.left - 8) + '" y="' + (y + 4) + '" text-anchor="end" fill="#7A776F" font-size="11" font-family="JetBrains Mono, monospace">' + (ms / 1000) + 's</text>');
    });

    var refs = [
      { ms: 4436, label: "Median 4.4s", color: "#0F766E", dash: "4,3", dy: 4 },
      { ms: 13313.3, label: "Mean 13.3s", color: "#B45309", dash: "none", dy: 4 },
      { ms: 90000, label: "90s Cap", color: "#C81E1E", dash: "5,4", dy: 4 }
    ];
    refs.forEach(function (ref) {
      var y = yPos(ref.ms);
      parts.push('<line x1="' + pad.left + '" y1="' + y + '" x2="' + (W - pad.right) + '" y2="' + y + '" stroke="' + ref.color + '" stroke-width="1.5" stroke-dasharray="' + ref.dash + '" />');
      parts.push('<text x="' + (W - pad.right + 8) + '" y="' + (y + ref.dy) + '" text-anchor="start" fill="' + ref.color + '" font-size="10.5" font-weight="600" font-family="JetBrains Mono, monospace">' + ref.label + '</text>');
    });

    var n = rows.length || 1;
    var step = cw / n;
    var barW = Math.max(4, Math.min(28, step * 0.72));

    rows.forEach(function (r, idx) {
      var x = pad.left + idx * step + (step - barW) / 2;
      var y = yPos(r.latency_ms);
      var bh = Math.max(2, pad.top + ch - y);
      var isErr = r.status === "error";
      var fill = isErr ? "#C81E1E" : "#254EDB";
      parts.push(
        '<rect class="lat-bar" data-idx="' + idx + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="2" fill="' + fill + '" opacity="0.88" style="cursor:pointer;" />'
      );
      if (n <= 18 || idx % 6 === 0) {
        parts.push('<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (H - 16) + '" text-anchor="middle" fill="#7A776F" font-size="10" font-family="JetBrains Mono, monospace">#' + r.id + '</text>');
      }
    });

    parts.push('<text x="' + (pad.left + cw / 2) + '" y="' + (H - 2) + '" text-anchor="middle" fill="#7A776F" font-size="10.5" font-family="Inter, sans-serif">Chronological Ledger Row ID (' + rows.length + ' calls shown)</text>');

    svg.innerHTML = parts.join("");

    svg.querySelectorAll(".lat-bar").forEach(function (bar) {
      bar.addEventListener("mouseenter", function (e) {
        var r = rows[Number(bar.getAttribute("data-idx"))];
        bar.setAttribute("opacity", "1");
        tooltip.innerHTML =
          '<div><strong>Row #' + r.id + ' · ' + esc(r.phase) + '</strong> (' + esc(r.status) + ')</div>' +
          '<div class="mono">' + (r.latency_ms / 1000).toFixed(2) + ' s (' + r.latency_ms.toLocaleString() + ' ms)</div>' +
          '<div>Model: <code>' + esc(r.model_served) + '</code></div>' +
          '<div>Cost: $' + r.cost_usd.toFixed(6) + (r.tokens_out !== null ? ' · Out: ' + r.tokens_out + ' tok' : '') + '</div>' +
          '<div>Note: ' + esc(r.note) + '</div>';
        tooltip.hidden = false;
        positionTooltip(e, tooltip, svg.parentElement);
      });
      bar.addEventListener("mousemove", function (e) {
        positionTooltip(e, tooltip, svg.parentElement);
      });
      bar.addEventListener("mouseleave", function () {
        bar.setAttribute("opacity", "0.88");
        tooltip.hidden = true;
      });
    });
  }

  /* 6. Context Growth Chart (SVG) */
  function renderContextChart() {
    var svg = document.getElementById("context-chart");
    var tooltip = document.getElementById("context-tooltip");
    var pts = D.contextGrowth;

    var W = 520, H = 260;
    var pad = { top: 22, right: 20, bottom: 38, left: 54 };
    var cw = W - pad.left - pad.right;
    var ch = H - pad.top - pad.bottom;
    var maxTok = 260000;
    var maxTurn = 305;

    function xPos(t) { return pad.left + (t / maxTurn) * cw; }
    function yPos(tok) { return pad.top + ch - (tok / maxTok) * ch; }

    var parts = [];
    [0, 50000, 100000, 150000, 200000, 250000].forEach(function (tok) {
      var y = yPos(tok);
      parts.push('<line x1="' + pad.left + '" y1="' + y + '" x2="' + (W - pad.right) + '" y2="' + y + '" stroke="#E5E3DC" stroke-width="1" />');
      parts.push('<text x="' + (pad.left - 8) + '" y="' + (y + 4) + '" text-anchor="end" fill="#7A776F" font-size="10.5" font-family="JetBrains Mono, monospace">' + (tok / 1000) + 'k</text>');
    });

    var y200 = yPos(200000);
    parts.push('<line x1="' + pad.left + '" y1="' + y200 + '" x2="' + (W - pad.right) + '" y2="' + y200 + '" stroke="#C81E1E" stroke-width="1.5" stroke-dasharray="5,4" />');
    parts.push('<text x="' + (pad.left + 6) + '" y="' + (y200 - 6) + '" fill="#C81E1E" font-size="10.5" font-weight="600" font-family="JetBrains Mono, monospace">200K context ceiling crossed (~Turn 255)</text>');

    var polyPts = pts.map(function (p) { return xPos(p.turn).toFixed(1) + "," + yPos(p.tokens).toFixed(1); }).join(" ");
    var areaPts = xPos(pts[0].turn).toFixed(1) + "," + (pad.top + ch) + " " + polyPts + " " + xPos(pts[pts.length - 1].turn).toFixed(1) + "," + (pad.top + ch);

    parts.push('<polygon points="' + areaPts + '" fill="rgba(37, 78, 219, 0.1)" />');
    parts.push('<polyline points="' + polyPts + '" fill="none" stroke="#254EDB" stroke-width="2.5" />');

    pts.forEach(function (p, i) {
      var x = xPos(p.turn), y = yPos(p.tokens);
      var col = p.tokens > 200000 ? "#C81E1E" : "#254EDB";
      parts.push('<circle class="ctx-dot" data-idx="' + i + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.8" fill="' + col + '" stroke="#FFFFFF" stroke-width="1.5" style="cursor:pointer;" />');
      if (p.turn === 1 || p.turn % 50 === 0) {
        parts.push('<text x="' + x.toFixed(1) + '" y="' + (H - 14) + '" text-anchor="middle" fill="#7A776F" font-size="10" font-family="JetBrains Mono, monospace">T' + p.turn + '</text>');
      }
    });

    svg.innerHTML = parts.join("");

    svg.querySelectorAll(".ctx-dot").forEach(function (dot) {
      dot.addEventListener("mouseenter", function (e) {
        var p = pts[Number(dot.getAttribute("data-idx"))];
        tooltip.innerHTML =
          '<div><strong>Turn ' + p.turn + '</strong></div>' +
          '<div class="mono">' + p.tokens.toLocaleString() + ' input tokens</div>' +
          '<div>' + (p.tokens > 200000 ? 'Exceeds typical 200K context window' : 'Linear tool-result accumulation') + '</div>';
        tooltip.hidden = false;
        positionTooltip(e, tooltip, svg.parentElement);
      });
      dot.addEventListener("mousemove", function (e) {
        positionTooltip(e, tooltip, svg.parentElement);
      });
      dot.addEventListener("mouseleave", function () {
        tooltip.hidden = true;
      });
    });
  }

  function positionTooltip(e, tooltip, container) {
    var rect = container.getBoundingClientRect();
    var left = e.clientX - rect.left + 12;
    var top = e.clientY - rect.top - 14;
    if (left + 250 > rect.width) left = Math.max(8, rect.width - 260);
    if (top < 0) top = 12;
    tooltip.style.left = left + "px";
    tooltip.style.top = top + "px";
  }

  /* 7. Session Telemetry & Routing Policy */
  function renderSessionAndRouting() {
    document.getElementById("session-telemetry-cards").innerHTML = D.sessionTelemetry.map(function (s) {
      return (
        '<div class="session-box">' +
          '<div class="session-box-title">' + esc(s.name) + ' · <span class="mono">' + esc(s.duration) + '</span></div>' +
          '<div class="session-metrics">' +
            '<div><span>Asst Turns</span><strong>' + esc(s.assistantTurns) + '</strong></div>' +
            '<div><span>Min / Turn</span><strong>' + esc(s.minPerTurn) + '</strong></div>' +
            '<div><span>Asst / User</span><strong>' + esc(s.asstPerUser) + '</strong></div>' +
            '<div><span>Read : Prod</span><strong>' + esc(s.ratio) + '</strong></div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    document.getElementById("promised-ladder").innerHTML = D.routingProbes.promisedLadder.map(function (row) {
      return (
        '<div class="ladder-row">' +
          '<span class="mono-pill">' + esc(row.group) + '</span>' +
          '<div><strong>' + esc(row.model) + '</strong> <span class="mono">(' + esc(row.provider) + ')</span><div style="font-size:0.75rem;color:var(--ink-secondary);">' + esc(row.role) + '</div></div>' +
        '</div>'
      );
    }).join("");

    document.getElementById("live-model-bars").innerHTML = D.meta.modelsServed.map(function (m) {
      var barColor = m.model.indexOf("mimo") !== -1 ? "var(--vermilion)" : m.model.indexOf("ling") !== -1 ? "var(--emerald)" : "var(--amber)";
      return (
        '<div class="model-bar-item">' +
          '<div class="model-bar-head"><code>' + esc(m.model) + '</code><span>' + m.count + ' / 49 (' + m.pct + '%)</span></div>' +
          '<div class="model-bar-track"><div class="model-bar-fill" style="width:' + m.pct + '%;background:' + barColor + ';"></div></div>' +
          '<div class="model-bar-role">' + esc(m.role) + '</div>' +
        '</div>'
      );
    }).join("");

    var tabsBar = document.getElementById("routing-tabs");
    tabsBar.innerHTML = D.routingProbes.tabs.map(function (t, idx) {
      return '<button type="button" class="tab-btn ' + (idx === 0 ? "active" : "") + '" role="tab" aria-selected="' + (idx === 0 ? "true" : "false") + '" data-tab="' + esc(t.id) + '">' + esc(t.label) + '</button>';
    }).join("");

    renderRoutingTab(D.routingProbes.tabs[0].id);
  }

  function renderRoutingTab(tabId) {
    var tab = D.routingProbes.tabs.find(function (t) { return t.id === tabId; }) || D.routingProbes.tabs[0];
    var panel = document.getElementById("routing-tab-panel");
    panel.innerHTML =
      '<div class="tab-headline">' + esc(tab.headline) + '</div>' +
      '<p class="tab-summary">' + esc(tab.summary) + '</p>' +
      '<div class="table-wrap"><table class="data-table compact-table"><thead><tr><th>Probe Input / Configuration</th><th>Router / Endpoint Outcome</th></tr></thead><tbody>' +
      tab.rows.map(function (r) {
        var cls = r.flag === "danger" ? "pill-vermilion" : r.flag === "warn" ? "pill-amber" : "pill-neutral";
        return '<tr><td><code>' + esc(r.input) + '</code></td><td><span class="status-pill ' + cls + '">' + esc(r.result) + '</span></td></tr>';
      }).join("") +
      '</tbody></table></div>';
  }

  /* 8. Architecture Split, Forensic Cards, Retractions & Issue Explorer */
  function renderForensicAndIssues() {
    var split = D.architectureSplit;
    function renderArchPanel(data, cls, pillCls) {
      return (
        '<article class="arch-panel ' + cls + '">' +
          '<span class="status-pill ' + pillCls + '">' + esc(data.badge) + '</span>' +
          '<h3>' + esc(data.title) + '</h3>' +
          '<p class="card-sub">' + esc(data.subtitle) + '</p>' +
          '<ul class="arch-list">' +
            data.items.map(function (it) {
              return '<li><span class="mono-pill">' + esc(it.id) + '</span><span>' + esc(it.text) + '</span></li>';
            }).join("") +
          '</ul>' +
        '</article>'
      );
    }
    document.getElementById("arch-split-grid").innerHTML =
      renderArchPanel(split.routerLayer, "arch-router", "pill-cobalt") +
      renderArchPanel(split.modelEscalationLayer, "arch-model", "pill-vermilion");

    document.getElementById("forensic-cards").innerHTML = D.forensicCases.map(function (c) {
      return (
        '<article class="forensic-card">' +
          '<div class="takeaway-top">' +
            '<span class="mono-pill">' + esc(c.tag) + '</span>' +
            '<span class="status-pill pill-vermilion">' + esc(c.severity) + '</span>' +
          '</div>' +
          '<h3>' + esc(c.title) + '</h3>' +
          '<div class="mini-label" style="margin-bottom:0;">' + esc(c.snippetLabel) + '</div>' +
          '<pre class="forensic-pre">' + esc(c.snippet) + '</pre>' +
          '<p>' + esc(c.explanation) + '</p>' +
        '</article>'
      );
    }).join("");

    document.getElementById("retracted-grid").innerHTML = D.retractedClaims.map(function (rc) {
      return (
        '<div class="retraction-item">' +
          '<span class="status-pill pill-amber">' + esc(rc.id) + ' · ' + esc(rc.status) + '</span>' +
          '<strong>Claim: ' + esc(rc.claim) + '</strong>' +
          '<div>' + esc(rc.truth) + '</div>' +
        '</div>'
      );
    }).join("");

    renderIssuesList("weave", "ALL", "");
  }

  function renderIssuesList(scopeFilter, statusFilter, query) {
    var q = (query || "").trim().toLowerCase();
    var scopedPool = D.issues.filter(function (it) {
      return scopeFilter === "all" || it.scope === scopeFilter;
    });
    var filtered = scopedPool.filter(function (it) {
      var statusOk = statusFilter === "ALL" || it.status === statusFilter;
      if (!statusOk) return false;
      if (!q) return true;
      var hay = (it.id + " " + it.title + " " + it.summary + " " + it.category + " " + it.evidence).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var scopeName = scopeFilter === "weave" ? "Weave Router & Agent issues" : scopeFilter === "methodology" ? "Benchmark & Harness QA notes" : "logged entries";
    document.getElementById("issue-count-label").textContent =
      "Showing " + filtered.length + " of " + scopedPool.length + " " + scopeName + " (" + D.issues.length + " total logged)";

    var list = document.getElementById("issues-list");
    if (!filtered.length) {
      list.innerHTML = '<div class="issue-row">No matching issue entries found. Try clearing your search or switching scope/status filters.</div>';
      return;
    }

    list.innerHTML = filtered.map(function (it) {
      return (
        '<article class="issue-row">' +
          '<div class="issue-row-top">' +
            '<span class="issue-id">' + esc(it.id) + '</span>' +
            '<span class="issue-title">' + esc(it.title) + '</span>' +
            '<span class="status-pill ' + tonePillClass(it.status) + '">' + esc(it.status) + '</span>' +
            '<span class="mono-pill">' + esc(it.severity) + '</span>' +
            '<span class="mono-pill">' + esc(it.category) + '</span>' +
          '</div>' +
          '<p class="issue-summary">' + esc(it.summary) + '</p>' +
          '<div class="issue-evidence">Evidence: ' + esc(it.evidence) + ' · ' + esc(it.date) + '</div>' +
        '</article>'
      );
    }).join("");
  }

  /* 9. Leadership Synthesis, Recommendations & SLATE */
  function renderRecsAndSlate() {
    document.getElementById("leadership-synthesis").innerHTML = D.leadershipSynthesis.map(function (item) {
      return (
        '<div class="leadership-cell">' +
          '<span class="status-pill pill-' + esc(item.tone) + '">' + esc(item.label) + '</span>' +
          '<p>' + esc(item.text) + '</p>' +
        '</div>'
      );
    }).join("");

    document.getElementById("recs-grid").innerHTML = D.recommendations.map(function (r) {
      var pTone = r.priority.indexOf("P0") === 0 ? "pill-vermilion" : "pill-cobalt";
      return (
        '<article class="rec-card">' +
          '<div><span class="status-pill ' + pTone + '">' + esc(r.priority) + '</span></div>' +
          '<h3>' + esc(r.title) + '</h3>' +
          '<p class="rec-block"><strong>Observed Problem:</strong> ' + esc(r.problem) + '</p>' +
          '<p class="rec-block"><strong>Recommended Action:</strong> ' + esc(r.action) + '</p>' +
        '</article>'
      );
    }).join("");

    document.getElementById("weave-questions-list").innerHTML = D.weaveQuestions.map(function (q) {
      return '<li>' + esc(q) + '</li>';
    }).join("");

    document.getElementById("slate-status-badge").textContent = D.slate.status;
    document.getElementById("slate-summary-text").textContent = D.slate.summary;

    document.getElementById("slate-arms-grid").innerHTML = D.slate.arms.map(function (a) {
      return '<div class="arm-box"><strong>' + esc(a.name) + '</strong><div>' + esc(a.desc) + '</div></div>';
    }).join("");

    document.getElementById("slate-stages-list").innerHTML = D.slate.stages.map(function (s) {
      return '<div class="stage-item"><span class="stage-badge">' + esc(s.stage) + '</span><div>' + esc(s.scope) + '</div></div>';
    }).join("");

    document.getElementById("slate-hypotheses-list").innerHTML = D.slate.hypotheses.map(function (h) {
      return '<div class="hyp-item"><span class="stage-badge">' + esc(h.id) + '</span><div>' + esc(h.claim) + '</div></div>';
    }).join("");

    document.getElementById("slate-budget-grid").innerHTML = D.slate.budget.map(function (b) {
      return '<div class="budget-cell"><span>' + esc(b.item) + '</span><strong class="mono">' + esc(b.value) + '</strong></div>';
    }).join("");
  }

  /* 10. Available Artifacts, Self-Check Probes & Raw Ledger */
  function renderEvidenceAndLedger() {
    document.querySelector("#available-artifacts-table tbody").innerHTML = D.availableArtifacts.map(function (a) {
      return '<tr><td><strong>' + esc(a.artifact) + '</strong></td><td>' + esc(a.contents) + '</td></tr>';
    }).join("");

    document.getElementById("self-check-probes-list").innerHTML = D.selfCheckProbes.map(function (p) {
      return (
        '<div class="cmd-card">' +
          '<div class="cmd-head"><span>' + esc(p.label) + '</span></div>' +
          '<p class="cmd-pre" style="font-family:var(--font-sans);color:var(--ink-secondary);font-size:0.81rem;">' + esc(p.desc) + '</p>' +
        '</div>'
      );
    }).join("");

    document.querySelector("#raw-ledger-table tbody").innerHTML = D.ledgerRows.map(function (r) {
      var lat = r.latency_ms !== null ? (r.latency_ms / 1000).toFixed(2) + "s" : "—";
      var stCls = r.status === "error" ? "pill-vermilion" : r.status === "manual" ? "pill-neutral" : "pill-emerald";
      return (
        '<tr>' +
          '<td class="mono">' + r.id + '</td>' +
          '<td class="mono">' + esc(r.phase) + '</td>' +
          '<td><code>' + esc(r.model_served) + '</code></td>' +
          '<td class="mono">$' + r.cost_usd.toFixed(6) + '</td>' +
          '<td class="mono">' + lat + '</td>' +
          '<td class="mono">' + r.cached_tokens + '</td>' +
          '<td><span class="status-pill ' + stCls + '">' + esc(r.status) + '</span></td>' +
          '<td>' + esc(r.note) + '</td>' +
        '</tr>'
      );
    }).join("");
  }

  /* 11. Interactive Event Wiring & Scroll Spy */
  function wireInteractions() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest(".query-toggle");
      if (btn) {
        var target = document.getElementById(btn.getAttribute("data-target"));
        if (!target) return;
        var open = target.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      }
    });

    var globalAuditBtn = document.getElementById("global-audit-toggle");
    var mobileAuditBtn = document.getElementById("mobile-audit-toggle");
    function toggleAuditAll() {
      var isOn = document.body.classList.toggle("audit-mode");
      globalAuditBtn.setAttribute("aria-pressed", String(isOn));
      mobileAuditBtn.setAttribute("aria-pressed", String(isOn));
      globalAuditBtn.querySelector("span:last-child").textContent = isOn ? "Hide Verification Notes" : "Show Verification Notes";
    }
    globalAuditBtn.addEventListener("click", toggleAuditAll);
    mobileAuditBtn.addEventListener("click", toggleAuditAll);

    document.getElementById("desktop-print-btn").addEventListener("click", function () { window.print(); });
    document.getElementById("mobile-print-btn").addEventListener("click", function () { window.print(); });

    document.getElementById("fit-filters").addEventListener("click", function (e) {
      var pill = e.target.closest(".filter-pill");
      if (!pill) return;
      this.querySelectorAll(".filter-pill").forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");
      renderFitMatrix(pill.getAttribute("data-filter"));
    });

    document.getElementById("latency-phase-filters").addEventListener("click", function (e) {
      var pill = e.target.closest(".filter-pill");
      if (!pill) return;
      this.querySelectorAll(".filter-pill").forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");
      renderLatencyChart(pill.getAttribute("data-phase"));
    });

    document.getElementById("routing-tabs").addEventListener("click", function (e) {
      var btn = e.target.closest(".tab-btn");
      if (!btn) return;
      this.querySelectorAll(".tab-btn").forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderRoutingTab(btn.getAttribute("data-tab"));
    });

    var currentScope = "weave";
    var currentStatus = "ALL";
    var searchEl = document.getElementById("issue-search");

    document.getElementById("issue-scope-filters").addEventListener("click", function (e) {
      var pill = e.target.closest(".filter-pill");
      if (!pill) return;
      this.querySelectorAll(".filter-pill").forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");
      currentScope = pill.getAttribute("data-scope");
      renderIssuesList(currentScope, currentStatus, searchEl.value);
    });

    document.getElementById("issue-status-filters").addEventListener("click", function (e) {
      var pill = e.target.closest(".filter-pill");
      if (!pill) return;
      this.querySelectorAll(".filter-pill").forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");
      currentStatus = pill.getAttribute("data-status");
      renderIssuesList(currentScope, currentStatus, searchEl.value);
    });

    searchEl.addEventListener("input", function () {
      renderIssuesList(currentScope, currentStatus, searchEl.value);
    });

    var progressBar = document.getElementById("reading-progress");
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc-link"));
    var sections = tocLinks.map(function (l) { return document.getElementById(l.getAttribute("data-section")); }).filter(Boolean);

    function onScroll() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + "%";

      var activeId = sections[0] ? sections[0].id : "";
      var scrollMark = window.scrollY + 140;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= scrollMark) activeId = sections[i].id;
      }
      tocLinks.forEach(function (l) {
        l.classList.toggle("active", l.getAttribute("data-section") === activeId);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  renderHeroStats();
  renderOrchestratorSection();
  renderBatteries();
  renderFitMatrix("all");
  renderR1Section();
  renderLatencyChart("ALL");
  renderContextChart();
  renderSessionAndRouting();
  renderForensicAndIssues();
  renderRecsAndSlate();
  renderEvidenceAndLedger();
  wireInteractions();
})();
