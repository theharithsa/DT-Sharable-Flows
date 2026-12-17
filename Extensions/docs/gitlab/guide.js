"use strict";
const $ = (id) => document.getElementById(id);
const value = (id) => $(id).value;
const { cases, rows } = data;
const groups = Array.from(new Set(rows.map((r) => r[11])), (key) =>
  rows.filter((r) => r[11] === key),
);
const main = $("content");
let current = 0;
const options = (values) =>
  values.map((s, i) => '<option value="' + i + '">' + s + "</option>").join("");
const paths = [
  "M5 3v18M5 8q0 6 7 6h6m-3-3 3 3-3 3M2 3h6M2 21h6",
  "M12 7v5l4 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
  "M4 3h16v18H4zM8 8h8M8 12h5M8 16h3",
  "M2 4h20v16H2zM2 8h20M6 15l3-3 3 3 5-4",
  "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12c0 4 18 4 18 0V6M3 12c0 4 18 4 18 0",
  "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  "M12 2C11 8 5 10 5 15a7 7 0 0 0 14 0c0-3-2-6-3-7l-1 4z",
  "M6 3v18M18 21v-8q0-8-8-8m3-3-3 3 3 3M3 21h6m6 0h6",
  "M3 5h18v5H3zM3 14h18v5H3zM7 7h1m-1 10h1",
  "M6 3v18M6 15q12 0 12-10M3 3h6M3 21h6M15 4h6",
  "M1 12h6l3-8 4 16 3-8h6",
  "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3",
  "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
  "M5 3h14v18H5zM8 8h8M8 12h8M8 16h4",
  "M12 2 3 6v6q1 7 9 10 8-3 9-10V6zM8 12l3 3 5-6",
  "M12 9a5 5 0 1 0-3 4l3-1 9 9 1-5-3-1-1-3-5-3z",
  "M3 3v18h18M8 16v-5m5 5V5m5 11V8",
  "M2 5h20v14H2zM2 5l10 8 10-8",
  "M10 15l-3 4h10l-3-4M6 9a6 6 0 1 1 12 0q0 3-4 6h-4q-4-3-4-6M10 22h4",
  "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7",
  "M8 8h12v13H8zM4 16H3V3h12v1",
];
const icon = (i) =>
  '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[i] +
  '"/></svg>';
const art =
  '<svg viewBox="0 0 360 200" fill="none" aria-hidden="true"><defs><linearGradient id="plane" x2="1" y2=".35"><stop stop-color="#2c71ff"/><stop offset="1" stop-color="#922bfb"/></linearGradient><linearGradient id="cap" x2="1" y2=".7"><stop stop-color="#6fffe6"/><stop offset="1" stop-color="#227fff"/></linearGradient><pattern id="mesh" width="64" height="32" patternUnits="userSpaceOnUse"><path d="M0 16 32 0 64 16 32 32Z" stroke="#a4abff" stroke-opacity=".17"/></pattern><g id="layer" stroke="#bcbfff" stroke-width="1.2"><path d="M-66 0 0-33 66 0v10L0 43l-66-33Z" fill="#4924bb"/><path d="M-66 0 0 33v10l-66-33Z" fill="#1c65ed"/><path d="M-66 0 0-33 66 0 0 33Z" fill="url(#plane)"/></g></defs><rect width="360" height="200" fill="url(#mesh)"/><g stroke-linejoin="round" stroke-width="2"><path d="M10 155 80 120 130 145 200 110 296 158 380 116M130 145 88 166 120 182" stroke="#9678ff"/><path d="M56 44 122 77 190 43 265 80 356 35M265 80 312 103 340 89" stroke="#54f5dd"/><path d="M190 126 272 167 246 180M86 103 150 71" stroke="#ff7fea"/></g><g fill="#5df2e0"><circle cx="56" cy="44" r="5"/><circle cx="340" cy="89" r="5"/><circle cx="265" cy="80" r="4"/></g><g fill="#caadff"><circle cx="80" cy="120" r="5"/><circle cx="296" cy="158" r="5"/><circle cx="120" cy="182" r="4"/></g><g transform="translate(192 130)"><use href="#layer"/><use href="#layer" y="-33"/><use href="#layer" y="-66"/><path d="M-66-66 0-99 66-66 0-33Z" fill="url(#cap)" stroke="#a0ffee"/><path d="M-37-66-19-57-14-72 4-55 11-72 21-65 37-73" stroke="#10265d" stroke-width="4" stroke-linejoin="round"/></g></svg>';
const themeMeta = document.querySelector('meta[name="color-scheme"]');
const themeSelect = $("theme");
const preference = "dt-gitlab-guide-theme";
function setAppearance(choice) {
  themeSelect.value =
    choice === "dark" || choice === "light" ? choice : "system";
  themeMeta.content =
    themeSelect.value === "system" ? "light dark" : themeSelect.value;
  themeSelect.options[0].text =
    "Auto · " +
    (matchMedia("(prefers-color-scheme: dark)").matches ? "Dark" : "Light");
}
setAppearance(themeMeta.content);
themeSelect.onchange = () => {
  setAppearance(themeSelect.value);
  try {
    if (themeSelect.value === "system") localStorage.removeItem(preference);
    else localStorage.setItem(preference, themeSelect.value);
  } catch {
    themeSelect.title = "Preference applies to this tab only.";
  }
};
window.addEventListener("storage", (e) => {
  if (e.key === preference || e.key === null) setAppearance(e.newValue);
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () =>
  setAppearance(themeSelect.value),
);
function readableKey(key) {
  const prefix = key.startsWith("gitlab.") ? "<span>gitlab.</span><wbr>" : "";
  return prefix + key.slice(prefix ? 7 : 0).replace(/([_.])/g, "$1<wbr>");
}
function metric(i, full = false) {
  const g = groups[i],
    [r, a, b, , , f, , , , d, n] = g[0];
  const kind =
    g.length === 2
      ? "Mean = interval sum ÷ matching samples. Skip zero samples."
      : g[0][4] === "Gauge"
        ? "Compare readings over time."
        : "Compare interval totals over equal windows.";
  return (
    '<div class="measure"><b>' +
    a +
    "</b> <small> · " +
    r +
    "</small><p>" +
    b +
    "</p>" +
    g
      .map(
        (x) =>
          '<div class="key"><small>' +
          x[4] +
          (x[8] === "Unspecified" || x[4] === x[8] ? "" : " · " + x[8]) +
          "</small><code>" +
          readableKey(x[3]) +
          '</code><button data-copy="' +
          x[3] +
          '" aria-label="Copy ' +
          x[3] +
          '">' +
          icon(20) +
          "Copy</button></div>",
      )
      .join("") +
    '<div class="hint">' +
    (i === 221 ? "Verify the source type first." : kind) +
    " " +
    (d === "None" ? "" : "Split by " + d + ".") +
    "</div>" +
    (n ? '<p class="warn">' + n + "</p>" : "") +
    (full
      ? "<details><summary>Prometheus source and YAML units</summary>" +
        g
          .map((x) => "<code>" + x[6] + "</code> · " + x[7] + " · " + x[8])
          .join("<br>") +
        "</details>"
      : "") +
    "</div>"
  );
}
const sections = [
  ["CI/CD", [0, 1, 2, 18, 19, 20, 21]],
  ["Platform health", [3, 5, 6, 22, 23, 26]],
  ["Database", [4, 24, 25]],
  ["Code & collaboration", [7, 8, 9, 10, 27, 28, 29]],
  ["Access & search", [11, 12, 30, 31]],
  ["Security & audit", [13, 14, 15, 32, 33, 34]],
  ["Reporting & administration", [16, 17, 35]],
];
const pictograms = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 0, 1, 2, 11, 3,
  5, 4, 4, 6, 9, 8, 3, 4, 12, 1, 16, 14, 5,
];
const grouped = () =>
  sections
    .map(
      ([title, ids]) =>
        '<optgroup label="' +
        title +
        '">' +
        ids
          .map(
            (i) => '<option value="' + i + '">' + cases[i].title + "</option>",
          )
          .join("") +
        "</optgroup>",
    )
    .join("");
function menu() {
  const words = value("find").trim().toLowerCase().split(/\s+/);
  $("issues").innerHTML =
    sections
      .map(([title, ids]) => {
        const hits = ids.filter((i) => {
          const c = cases[i];
          const corpus = [
            title,
            c.title,
            c.why,
            c.example,
            ...c.steps.flatMap((s) => [s.t, s.d]),
            ...c.ids.flatMap((j) => [groups[j][0][1], groups[j][0][3]]),
          ]
            .join(" ")
            .toLowerCase();
          return words.every((w) => corpus.includes(w));
        });
        return hits.length
          ? '<span class="category">' +
              title +
              " · " +
              hits.length +
              "</span>" +
              hits
                .map(
                  (i) =>
                    '<button data-issue="' +
                    i +
                    '" aria-current="' +
                    (current === i) +
                    '">' +
                    icon(pictograms[i]) +
                    cases[i].title +
                    "</button>",
                )
                .join("")
          : "";
      })
      .join("") || "No matching issues.";
}
const simulations = [
  {
    names: ["Push", "Queue", "Runner auth", "Job pickup", "Build"],
    at: 2,
    metrics: [57, 72, 170],
    notes: [
      "Jobs pile up in the queue. The newest build never starts.",
      "Runner sign-ins fail after a credential change. Check the runner logs and verify the configured credential.",
      "After authentication is restored, runners claim jobs again. Watch the queue drain.",
    ],
  },
  {
    names: ["Commit", "Setup", "Build", "Tests", "Finish"],
    at: 3,
    metrics: [66, 81, 84],
    notes: [
      "Pipelines take longer to finish even though setup time is steady.",
      "More dependencies force tests to wait on each other. Inspect the longest chain in the pipeline graph.",
      "Independent tests run in parallel again. Compare completion time for similar pipelines.",
    ],
  },
  {
    names: ["Runner", "Execute", "Log upload", "Finalize", "Job log"],
    at: 2,
    metrics: [56, 74, 75],
    notes: [
      "A job exits successfully, but its output is missing.",
      "Log volume surged before upload errors appeared. Check runner output and log storage.",
      "The trace finishes uploading. Open the completed job and check its last log line.",
    ],
  },
  {
    names: ["Browser", "Proxy", "Puma", "Rails", "Response"],
    at: 2,
    metrics: [191, 155, 167],
    notes: [
      "Page requests slow down and wait for a free Puma thread.",
      "Available capacity drops to zero. Open a slow trace and check which calls keep threads busy.",
      "Once the blocking call clears, queue time falls and pages load normally.",
    ],
  },
  {
    names: ["Request", "Pool", "SQL", "Commit", "Response"],
    at: 1,
    metrics: [97, 94, 88],
    notes: [
      "Requests wait for a database connection before reaching SQL.",
      "Busy connections reach the pool limit. Check for long transactions holding connections.",
      "After the long transaction ends, waiting requests proceed. Verify that the pool has spare capacity.",
    ],
  },
  {
    names: ["Enqueue", "Redis", "Sidekiq", "Execute", "Complete"],
    at: 2,
    metrics: [271, 274, 270],
    notes: [
      "Jobs sit in Redis for four minutes but run in three seconds.",
      "All worker slots are busy. Check concurrency and which queues the workers serve.",
      "Eligible workers pick up the backlog. Verify that wait time falls while execution stays fast.",
    ],
  },
  {
    names: ["Request", "Worker", "Memory", "Watchdog", "Response"],
    at: 2,
    metrics: [210, 215, 220],
    notes: [
      "The worker exceeds its memory limit and restarts during processing.",
      "Private memory climbs between restarts. Compare allocations with a stable worker running similar jobs.",
      "After the memory issue is resolved, the worker stays up through a comparable load cycle.",
    ],
  },
  {
    names: ["Open MR", "Collect", "Compare", "Render", "Review"],
    at: 3,
    metrics: [112, 42, 114],
    notes: [
      "The change takes six seconds to display even though the comparison takes one.",
      "Cached highlights are slow to display. Compare first and repeat views of the same diff.",
      "After rendering improves, reopen the review and expand a large section to verify it.",
    ],
  },
  {
    names: ["Request", "Cache", "Data fetch", "Render", "Response"],
    at: 1,
    metrics: [46, 47, 45],
    notes: [
      "More cache lookups miss, increasing the work needed to serve each request.",
      "Check cache rebuild time and compare the latest key format and expiry settings with the previous release.",
      "Repeated reads hit warm entries again. Confirm that SQL calls per request also fall.",
    ],
  },
  {
    names: ["Git push", "GitLab", "Gitaly", "Storage", "Result"],
    at: 2,
    metrics: [116, 117, 182],
    notes: [
      "A push reaches GitLab but the repository call fails.",
      "The circuit opens repeatedly. Check Gitaly logs and storage response times for the affected repository.",
      "After the service recovers, retry the affected push and verify the circuit stays closed.",
    ],
  },
  {
    names: ["Connect", "Subscribe", "Broadcast", "Delivery", "Browser"],
    at: 1,
    metrics: [10, 9, 11],
    notes: [
      "The browser connects but its subscription is rejected. Updates appear only after refresh.",
      "Confirmations drop while rejections rise. Inspect the session and channel permissions.",
      "With a valid subscription, a test update reaches the browser without refreshing.",
    ],
  },
  {
    names: ["API call", "Identity", "Rate limit", "Endpoint", "Response"],
    at: 2,
    metrics: [164, 196, 192],
    notes: [
      "Signed-in clients receive HTTP 429 responses instead of reaching the endpoint.",
      "The matching rule is near its allowance. Compare the request burst with its configured time window.",
      "After the client slows its retries, verify that legitimate calls succeed and 429 responses subside.",
    ],
  },
  {
    names: ["Commit", "Queue", "Indexer", "Index", "Search"],
    at: 2,
    metrics: [242, 235, 236],
    notes: [
      "Search responds quickly, but a recent commit is missing from the results.",
      "Queue time rises while processing time stays flat. Check indexing worker assignment.",
      "The backlog clears. Search for the exact change and confirm that newer commits appear too.",
    ],
  },
  {
    names: ["Event", "NATS", "Dispatch", "Receiver", "Audit log"],
    at: 3,
    metrics: [15, 21, 13],
    notes: [
      "The broker accepts events, but the destination rejects delivery.",
      "Retries run out. Inspect receiver responses and reconcile missing event IDs before replay.",
      "After delivery resumes, verify a new event at the receiver and account for the earlier gap.",
    ],
  },
  {
    names: ["Policy", "Sync", "Scan", "Approval", "Merge"],
    at: 1,
    metrics: [267, 258, 255],
    notes: [
      "A merge request still uses the previous policy revision.",
      "A group update queued many projects. Check failed sync jobs and the affected project revision.",
      "Once the policy propagates, verify the expected approval rule on a test merge request.",
    ],
  },
  {
    names: ["Scan", "Check", "Partner API", "Verdict", "Report"],
    at: 2,
    metrics: [266, 264, 263],
    notes: [
      "The partner API limits requests. Some secret checks have no verdict.",
      "Inspect provider quotas and response times. Keep incomplete checks separate from invalid secrets.",
      "When quota is available, retry an authorized check and verify that it returns a verdict.",
    ],
  },
  {
    names: ["Activity", "Events", "Ingestion", "Query", "Report"],
    at: 2,
    metrics: [140, 139, 141],
    notes: [
      "The report shows a drop in activity while queries still respond quickly.",
      "Emitted volume is steady but event delivery failures rise. Reconcile the missing interval with source records.",
      "Confirm successful delivery and compare the refreshed report with the original source.",
    ],
  },
  {
    names: ["Email", "Receive", "Process", "Notify", "Inbox"],
    at: 3,
    metrics: [146, 119, 145],
    notes: [
      "An incoming message creates a ticket but the sender gets no acknowledgement.",
      "Inbound errors remain low. Check whether a notification was generated and inspect mail provider delivery logs.",
      "Send a test message and verify both the acknowledgement and a follow-up comment in the inbox.",
    ],
  },
  {
    names: ["Poll", "Match", "Claim", "Register", "Execute"],
    at: 2,
    metrics: [171, 78, 57],
    notes: [
      "Invalid matches rise while runners still find jobs. Compare invalid results with found and empty results over the same window.",
      "Registration failures rise despite successful authentication. Check a failed runner request for a concurrent claim before changing credentials.",
      "A pending job registers once and reports progress. Registration failures return to their usual share.",
    ],
  },
  {
    names: ["Runner", "Request", "Queue scan", "Match", "Reply"],
    at: 2,
    metrics: [77, 68, 69],
    notes: [
      "Job request handling slows even though runners are online. Compare request handling and retrieval means, then confirm the overlap in a trace.",
      "Queue iterations slow as observed depth grows. Check whether restrictive job tags leave most jobs ineligible for the polling runners.",
      "Retrieval time returns to baseline and a matching job starts promptly under similar load.",
    ],
  },
  {
    names: ["Commit", "Template", "Build", "Deploy", "Result"],
    at: 3,
    metrics: [51, 58, 62],
    notes: [
      "Failed Auto DevOps completions rise. Split by status and compare with overall completions. Check pipeline history for the affected projects.",
      "Job failures cluster around one runner type. Inspect the failure reason and the first failed job log to distinguish infrastructure from script errors.",
      "A representative Auto DevOps deployment succeeds and the failed share falls across comparable runs.",
    ],
  },
  {
    names: ["Job", "Credentials", "Registry", "Image", "Start"],
    at: 1,
    metrics: [54, 49, 59],
    notes: [
      "Credential skips coincide with image pull failures. Confirm the job uses Artifact Central and inspect the runner error without recording secrets.",
      "The billing driver reports unclassified responses. Check the verdict and service status. An unknown response alone does not prove denial.",
      "The same job pulls its intended image using authorized credentials and reaches the first script step.",
    ],
  },
  {
    names: ["Client", "Router", "Rails", "Handler", "Response"],
    at: 2,
    metrics: [192, 203, 201],
    notes: [
      "HTTP 5xx responses rise after deployment. Split by method and status, then compare with unhandled Rack errors and release timestamps.",
      "One endpoint reports more error-labelled requests. Filter by the error dimension and inspect a failed trace for a Rails exception or routing change.",
      "The affected request succeeds, the 5xx share normalizes and timely success recovers at comparable volume.",
    ],
  },
  {
    names: ["Deploy", "Boot", "Workers", "Threads", "Traffic"],
    at: 2,
    metrics: [150, 211, 153],
    notes: [
      "Running workers stay below the configured count. Check stale workers and compare like-for-like processes during the rollout.",
      "Rails startup takes longer after the release. Review compilation cache events and process start times against startup logs.",
      "Running workers match the intended configuration and connections stop queuing under normal traffic.",
    ],
  },
  {
    names: ["Request", "Router", "Primary", "Query", "Result"],
    at: 2,
    metrics: [100, 89, 104],
    notes: [
      "Primary calls increase while replica calls fall. Compare writes and request volume before attributing the change to read routing.",
      "Primary SQL time rises while replica traffic falls. Confirm the database destination in request traces and inspect replica health.",
      "Eligible reads use the intended replicas again and primary latency recovers without a loss of completed writes.",
    ],
  },
  {
    names: ["Move", "Lock", "Update", "Commit", "Access"],
    at: 1,
    metrics: [85, 108, 121],
    notes: [
      "The namespace synchronization deadlock counter increments. Match its timestamp with the move and inspect the recorded source. Other deadlocks need database logs.",
      "Concurrent writes overlap the failed move. Check lock owners and transaction history before retrying the operation.",
      "The move completes once, expected access is preserved and the namespace deadlock counter stops increasing.",
    ],
  },
  {
    names: ["Request", "Worker", "Open file", "Read", "Reply"],
    at: 2,
    metrics: [219, 190, 220],
    notes: [
      "Open descriptors approach the process limit. Compare readings for the same process and confirm an open-file error in the logs.",
      "New Redis connections grow while HTTP load stays flat. Inspect socket ownership and connection reuse. Connection counts alone cannot prove a leak.",
      "Open descriptors stabilize below the limit across a normal peak and previously failing requests succeed.",
    ],
  },
  {
    names: ["Source", "Fetch", "Import", "Worker", "Project"],
    at: 2,
    metrics: [188, 159, 271],
    notes: [
      "Stuck import events increase after new imports begin. Check individual import status because these events do not count unique stalled projects.",
      "Outbound calls slow down or fail. Inspect an import trace to identify the remote host and check source availability and permissions.",
      "The intended repository finishes importing and its expected branches and files are available.",
    ],
  },
  {
    names: ["Client", "Headers", "ETag", "Render", "Reply"],
    at: 2,
    metrics: [36, 175, 178],
    notes: [
      "ETag hits drop while middleware activity stays steady. Compare HTTP 304 and 200 counts on equivalent requests.",
      "Missing conditional headers rise. Compare the request at the client and proxy. If headers arrive, investigate missing cache keys instead.",
      "An unchanged resource returns the expected conditional response and repeated rendering work falls.",
    ],
  },
  {
    names: ["Page", "Access", "Storage", "Fetch", "Display"],
    at: 2,
    metrics: [147, 122, 160],
    notes: [
      "Missing upload events rise alongside failed requests. Match a specific attachment request with storage logs and its expected object path.",
      "Embedded file outcomes indicate whether rendering was refused. For repository embeds, verify access and file type separately from uploaded attachments.",
      "An authorized user can open the original file and a newly uploaded file, and missing-file events subside.",
    ],
  },
  {
    names: ["Project", "Placement", "Storage", "Index", "Search"],
    at: 2,
    metrics: [237, 279, 287],
    notes: [
      "Replica planning failures rise while existing searches still work. Check node status and the distribution of enabled namespaces.",
      "An eligible node has little unclaimed storage. Compare utilization and watermark levels across eligible nodes before planning additional capacity.",
      "Replica placement succeeds for the affected namespace and its repository becomes searchable.",
    ],
  },
  {
    names: ["Upgrade", "Schema", "Index task", "Query", "Results"],
    at: 1,
    metrics: [245, 277, 231],
    notes: [
      "Zoekt errors rise for a specific search scope. Match search type and scope in both counters and compare timely results.",
      "Multiple schema versions remain during rollout. Compare the expected version with actual node versions and inspect affected index states. Mixed versions alone can be normal.",
      "Previously affected repositories return expected results and task errors return to baseline.",
    ],
  },
  {
    names: ["Event", "Publish", "Consumer", "Receiver", "Record"],
    at: 2,
    metrics: [27, 23, 16],
    notes: [
      "Fewer batches meet the dispatch target. Divide timely batches by evaluated batches and compare with mean dispatch lag.",
      "Publication stays fast but messages are already old at fetch. Inspect consumer availability, retries and fallback activity.",
      "New events arrive within the agreed time and old batches drain without unexplained gaps.",
    ],
  },
  {
    names: ["Branches", "Compare", "Paths", "Aggregate", "Report"],
    at: 1,
    metrics: [144, 124, 120],
    notes: [
      "Elapsed comparison time rises faster than CPU time. Compare the same workload and inspect traces for waits or scheduling delays.",
      "Dependency lookup takes longer as more ancestor paths are found. Confirm a dependency lookup appears in the affected workflow before assigning it blame.",
      "The same branch comparison returns complete findings within its usual duration.",
    ],
  },
  {
    names: ["Edit", "Save", "Sync", "Refresh", "Review"],
    at: 1,
    metrics: [260, 258, 259],
    notes: [
      "Configuration updates take longer than usual. Compare creation, edit and deletion paths separately and verify the saved policy revision.",
      "A large number of projects entered synchronization. Compare duration with failures and check the target project revision.",
      "Both existing and new merge requests show the intended rule and approval requirements.",
    ],
  },
  {
    names: ["Deletion", "Schedule", "Reassign", "Verify", "Finish"],
    at: 2,
    metrics: [125, 271, 272],
    notes: [
      "The oldest record keeps aging and the backlog is flat. Check whether a particular record is repeatedly deferred.",
      "Queue delay increases while workers are busy. Verify that the relevant migration queue is served and check its scheduling policy.",
      "The oldest waiting record advances, the backlog drains and a sample record has the expected ownership.",
    ],
  },
];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let endSimulation = () => {};
const phaseNames = ["Failure", "Investigate", "Recovery"];
function simulate() {
  const { names, at, metrics, notes } = simulations[current];
  const root = $("sim");
  let phase = 0,
    playing = !reducedMotion.matches,
    elapsed = 0,
    started = 0,
    timer = 0,
    finished = false;
  const duration = 9500;
  root.innerHTML =
    '<div class="simbar"><strong>SIMULATION</strong><div class="phases">' +
    phaseNames
      .map((name, i) => '<button id="phase' + i + '">' + name + "</button>")
      .join("") +
    '</div><button id="play"></button></div><div id="path"></div><div class="caption"><p id="explain"></p><button id="inspect"></button></div><div class="meter"><i></i></div>';
  const paint = () => {
    root.dataset.phase = String(phase);
    phaseNames.forEach((_, i) =>
      $("phase" + i).setAttribute("aria-pressed", String(i === phase)),
    );
    $("path").innerHTML = names
      .map((name, i) => {
        const target = i === at && phase !== 2;
        const waiting = i > at && phase !== 2;
        const state = target
          ? phase === 0
            ? "blocked"
            : "probe"
          : waiting
            ? "waiting"
            : "ok";
        const label = target
          ? phase === 0
            ? "problem"
            : "inspect here"
          : waiting
            ? "waiting"
            : "passed";
        const symbol = target
          ? phase === 0
            ? "M6 6l12 12M18 6 6 18"
            : paths[12]
          : waiting
            ? "M8 7v10M16 7v10"
            : "M5 12l5 5 9-10";
        return (
          '<div class="station ' +
          state +
          '" style="--order:' +
          i +
          '"><span class="disc"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
          symbol +
          '"/></svg></span><span>' +
          name +
          '<span class="sr">, ' +
          label +
          "</span></span>" +
          (i < 4
            ? '<span class="track ' +
              (phase !== 2 && i >= at ? "idle" : "") +
              '"><i></i></span>'
            : "") +
          "</div>"
        );
      })
      .join("");
    $("explain").textContent = notes[phase];
    $("inspect").innerHTML =
      icon(16) + " " + groups[metrics[phase]][0][1] + " ↗";
  };
  function sync() {
    clearTimeout(timer);
    root.classList.toggle("paused", !playing);
    $("play").innerHTML = finished
      ? "↻ Replay"
      : playing
        ? "Ⅱ Pause"
        : "▶ Play";
    const meter = root.querySelector(".meter i");
    meter.style.animationDelay = "-" + (phase * duration + elapsed) + "ms";
    meter.style.animationName = "none";
    void meter.offsetWidth;
    meter.style.animationName = "progress";
    if (!playing) return;
    started = performance.now();
    timer = window.setTimeout(() => {
      if (phase === 2) {
        playing = false;
        finished = true;
        elapsed = duration;
      } else {
        phase++;
        elapsed = 0;
        paint();
      }
      sync();
    }, duration - elapsed);
  }
  function pause() {
    if (playing) {
      elapsed = Math.min(duration, elapsed + performance.now() - started);
      playing = false;
      sync();
    }
  }
  $("play").onclick = () => {
    if (playing) {
      pause();
      return;
    }
    if (finished) {
      phase = 0;
      finished = false;
      elapsed = 0;
      paint();
    }
    playing = true;
    sync();
  };
  phaseNames.forEach(
    (_, i) =>
      ($("phase" + i).onclick = () => {
        phase = i;
        elapsed = 0;
        playing = false;
        finished = false;
        paint();
        sync();
      }),
  );
  $("inspect").onclick = () => {
    pause();
    const key = groups[metrics[phase]][0][3];
    const card = main
      .querySelector('[data-copy="' + key + '"]')
      .closest(".measure");
    card.closest("details").open = true;
    card.tabIndex = -1;
    card.focus({ preventScroll: true });
    card.scrollIntoView({
      block: "center",
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  };
  const hidden = () => {
    if (document.hidden) pause();
  };
  document.addEventListener("visibilitychange", hidden);
  reducedMotion.addEventListener("change", pause);
  endSimulation = () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", hidden);
    reducedMotion.removeEventListener("change", pause);
  };
  paint();
  sync();
}
function render() {
  endSimulation();
  const [page, num] = location.hash.slice(1).split("/");
  const mode = ["how", "lib"].includes(page) ? page : "inc";
  if (cases[Number(num)]) current = Number(num);
  for (const id of ["inc", "lib", "how"])
    $(id).setAttribute("aria-pressed", String(mode === id));
  $("layout").className = mode === "inc" ? "" : "library";
  $("menu").hidden = mode !== "inc";
  window.scrollTo(0, 0);
  if (mode === "lib") {
    library(num);
    return;
  }
  if (mode === "how") {
    instructions();
    return;
  }
  menu();
  if (innerWidth > 900)
    document
      .querySelector("#issues [aria-current=true]")
      ?.scrollIntoView({ block: "nearest" });
  const c = cases[current],
    count = new Set([...c.ids, ...c.steps.flatMap((s) => s.p)]);
  $("find").parentElement.querySelector("svg") ||
    $("find").insertAdjacentHTML("beforebegin", icon(12));
  main.innerHTML =
    '<select id="mobile" aria-label="Choose issue">' +
    grouped() +
    '</select><div class="hero">' +
    art +
    "<div><small>GITLAB &nbsp; / &nbsp; SCENARIO " +
    String(current + 1).padStart(2, "0") +
    "</small><h1>" +
    c.title +
    "</h1><p>" +
    c.why +
    '</p></div><div id="sim" role="group" aria-label="Incident simulation"></div></div><div class="line"><h2>Investigation steps</h2><button data-related="' +
    current +
    '">View ' +
    Array.from(count).reduce((t, j) => t + groups[j].length, 0) +
    ' related keys →</button></div><div class="investigate"><div><p class="intro">' +
    icon(1) +
    "Compare with a healthy period for the same cluster, environment and traffic level.</p>" +
    c.steps
      .map(
        (s, j) =>
          '<div class="step"><span class="num">' +
          (j + 1) +
          "</span><div><h3>" +
          s.t +
          "</h3><p>" +
          s.d +
          "</p><details " +
          (j === 0 ? "open" : "") +
          "><summary>" +
          "Metrics to check (" +
          s.p.length +
          ")" +
          "</summary>" +
          s.p.map((i) => metric(i)).join("") +
          "</details></div></div>",
      )
      .join("") +
    '</div><div class="rail"><div class="box"><b>' +
    icon(18) +
    "Example investigation</b><p>" +
    c.example +
    '</p></div><div class="success"><b>' +
    icon(19) +
    "Confirm recovery</b><p>" +
    c.done +
    '</p></div><button id="read">How to chart metrics →</button></div></div>';
  $("mobile").value = String(current);
  $("mobile").onchange = () => (location.hash = "inc/" + value("mobile"));
  simulate();
  $("read").onclick = () => (location.hash = "how");
}
function library(num) {
  const roles = [...new Set(rows.map((x) => x[0]))].sort(),
    features = [...new Set(rows.map((x) => x[5]))].sort();
  main.innerHTML =
    '<h1>Metric explorer</h1><p>Search by symptom, metric name or dimension. Each measurement links back to its investigation.</p><div id="tools"><input type="search" id="q" aria-label="Search metrics" placeholder="Search metrics and dimensions"><select id="scenario" aria-label="Issue"><option value="">All issues</option>' +
    grouped() +
    '</select><select id="role" aria-label="Persona"><option value="">All personas</option>' +
    options(roles) +
    '</select><select id="feature" aria-label="Feature set"><option value="">All feature sets</option>' +
    options(features) +
    '</select><button id="reset">Reset</button></div><b id="total" aria-live="polite"></b><div id="results"></div>';
  if (cases[Number(num)]) $("scenario").value = num;
  function filter() {
    let keys = 0,
      m = 0;
    $("results").innerHTML =
      groups
        .map((g, i) => {
          const related = cases
            .map((c, k) => ({ c, k }))
            .filter(
              ({ c }) =>
                c.ids.includes(i) || c.steps.some((s) => s.p.includes(i)),
            );
          if (
            (value("scenario") &&
              !related.some((z) => String(z.k) === value("scenario"))) ||
            (value("role") && roles[+value("role")] !== g[0][0]) ||
            (value("feature") && features[+value("feature")] !== g[0][5]) ||
            !value("q")
              .toLowerCase()
              .trim()
              .split(/\s+/)
              .every((w) =>
                [...g.flat(), ...related.map((z) => z.c.title)]
                  .join(" ")
                  .toLowerCase()
                  .includes(w),
              )
          )
            return "";
          keys += g.length;
          m++;
          return (
            '<div class="box"><span class="tag">' +
            g[0][5] +
            "</span>" +
            metric(i, true) +
            related
              .map(
                (z) =>
                  '<button data-issue="' +
                  z.k +
                  '">' +
                  z.c.title +
                  " →</button>",
              )
              .join(" ") +
            "</div>"
          );
        })
        .join("") || "<p>No matching metrics. Try removing a filter.</p>";
    $("total").textContent =
      keys + " keys · " + m + (m === 1 ? " measurement" : " measurements");
  }
  $("tools").oninput = filter;
  $("reset").onclick = () => {
    if (location.hash === "#lib") library("");
    else location.hash = "lib";
  };
  filter();
}
function instructions() {
  main.innerHTML =
    '<h1>How to read the evidence</h1><div class="box"><h2>1. Set the scope</h2><p>Copy a metric key from an investigation. In Dynatrace, find it in Metrics and chart it. Filter by <code>gitlab.environment</code> and <code>gitlab.cluster</code>. Start with 30 minutes around the incident and compare with a healthy period. Use one-minute resolution where available.</p><p>If a series is absent, confirm the feature set is enabled, the exporter exposes the series and ActiveGate can collect it. Missing data is different from a measured zero.</p></div><div class="box"><h2>2. Choose the calculation</h2><p><b>Gauge</b> · Plot queue size over time. A change from 40 to 120 jobs in ten minutes means 80 more jobs are waiting. It does not tell you how long each job waited.</p><p><b>Count</b> · Sum interval counts. For raw cumulative Prometheus counters use reset-aware increases first. Avoid differencing a series twice.</p><p><b>Paired keys</b> · Divide total duration by the total sample count for the same period and dimensions. A sum of 600 seconds over 12 pipelines means 50 seconds per completed pipeline. These keys cannot give p95 or p99.</p><h3>Try the calculation</h3><p class="hint">Illustrative values. Enter totals from your chart.</p><div id="tools"><label>Sum or failures <input id="top" type="number" min="0" value="600"></label><label>Samples or attempts <input id="bottom" type="number" min="1" value="12"></label><select id="calc" aria-label="Calculation"><option>Mean duration</option><option>Failure percentage</option></select></div><b id="out" aria-live="polite"></b></div><div class="box"><h2>3. Confirm the cause</h2><p>Example: the queue grows from 40 to 120, failed runner registrations rise from 1 to 20 per 100 attempts, and authentication failures rise after a credential change. Check runner logs for authorization errors before adding capacity. If authentication is healthy, inspect tag matching and busy runner slots instead.</p><p>Record the time, affected workflow, changed metric, corroborating log or trace, action taken and recovery reading. Compare similar traffic before claiming an improvement.</p></div><button data-issue="' +
    current +
    '">Return to ' +
    cases[current].title +
    "</button>";
  const calc = () => {
    const a = +value("top"),
      b = +value("bottom"),
      ratio = value("calc") === "Failure percentage";
    $("out").textContent =
      !value("top") ||
      a < 0 ||
      b <= 0 ||
      !Number.isInteger(b) ||
      (ratio && (a > b || !Number.isInteger(a)))
        ? "Enter valid totals with a positive whole denominator."
        : ((a / b) * (ratio ? 100 : 1)).toLocaleString("en", {
            maximumFractionDigits: 4,
          }) + (ratio ? "% failed" : " seconds per observation");
  };
  $("tools").oninput = calc;
  calc();
}
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const { issue, copy, related } = btn.dataset;
  if (issue !== undefined) {
    $("find").value = "";
    location.hash = "inc/" + issue;
  }
  if (related !== undefined) location.hash = "lib/" + related;
  if (copy) {
    try {
      await navigator.clipboard.writeText(copy);
      btn.textContent = "Copied";
      setTimeout(() => (btn.innerHTML = icon(20) + "Copy"), 1600);
    } catch {
      window.prompt("Copy metric key", copy);
    }
  }
});
$("find").oninput = menu;
for (const id of ["inc", "lib", "how"])
  $(id).onclick = () => (location.hash = id === "inc" ? "inc/" + current : id);
window.onhashchange = render;
render();
