# Engineering projects

[Profile](https://github.com/mekala27-45) · [Live portfolio](https://mekala27-45.github.io/) · [Open-source contributions](CONTRIBUTIONS.md)

[Daily builds](#build-log) · [Standalone projects](#standalone-projects)

## Choose a problem

| Area | Question | Code and evidence |
| --- | --- | --- |
| Applied AI and agents | Which tasks stop working when I switch coding agents? | [Trajectory](https://github.com/mekala27-45/trajectory) · [Compare two runs](https://mekala27-45.github.io/trajectory/reliability/) |
| Machine learning and search | Does fine-tuning rank relevant papers higher across 300 held-out queries? | [Hardcase](https://github.com/mekala27-45/hardcase) · [Try search](https://mekala27-45.github.io/hardcase/) |
| Deep learning | What changes when a decoder reuses previously computed keys and values? | [NanoGPT Lab](https://github.com/mekala27-45/nanogpt-lab) |
| Computer vision | Can a browser classify a photo without uploading it? | [EdgeVision](https://github.com/mekala27-45/edge-vision) |
| Multimodal search | When does a screenshot point to the wrong bug report? | [FrameFind](https://github.com/mekala27-45/engineering-lab/tree/c6c6f77ee395b51fe6314ddd6f846d55c1c6cd34/projects/2026-12-19-framefind) · [Demo](https://mekala27-45.github.io/engineering-lab/2026-12-19-framefind/) · [Case study](https://mekala27-45.github.io/writing/framefind-screenshot-search) |
| Full-stack software | How can a support agent review evidence before approving an action? | [Handoff](https://github.com/mekala27-45/handoff) |
| Application security | How do tool permissions and redaction work when an agent streams a response? | [MCP and LLM Gateway](https://github.com/mekala27-45/mcp-llm-gateway) · [Skillgate](https://github.com/mekala27-45/skillgate) |
| Network security | How can an AI agent's outbound requests stay within an approved policy? | [Egress Guard](https://github.com/mekala27-45/egress-guard) · [Example policy](https://github.com/mekala27-45/egress-guard/blob/5d6e37ded005721442d82654b7d90ee419cf358b/policies/strict.json) |
| Networking and monitoring | Which DNS, TCP, TLS and HTTP delays slip past a fixed latency rule? | [Hopmark](https://github.com/mekala27-45/hopmark) · [Replay an incident](https://mekala27-45.github.io/hopmark/) |
| Data engineering | Do two pipelines agree after duplicate and late events? | [Friction](https://github.com/mekala27-45/friction) |
| Stream processing | Why can a restart count a $25 payment twice? | [StreamRecovery](https://github.com/mekala27-45/stream-recovery) · [Replay a crash](https://mekala27-45.github.io/stream-recovery/) · [Kafka and Flink test](https://github.com/mekala27-45/stream-recovery/actions/runs/50355436184) |
| SQL and data quality | Why does a $100 sale with two refunds show $175 in net revenue instead of $75? | [DataTrust SQL](https://github.com/mekala27-45/datatrust-sql) · [Compare four queries](https://github.com/mekala27-45/datatrust-sql/blob/8dfbc5dcbc2fa5279c7bca0bfffe23ae03f4493d/docs/report.json) |
| Analytics and experimentation | When is it fair to compare delivery weeks or stop an experiment? | [Northstar](https://github.com/mekala27-45/northstar) · [Readout](https://github.com/mekala27-45/readout) |
| Automation and reliability | How can a retry avoid booking the same appointment twice? | [MCP Retry Lab](https://github.com/mekala27-45/mcp-retry-lab) · [Replay a retry](https://mekala27-45.github.io/mcp-retry-lab/) |
| Infrastructure and observability | Can a request succeed even when its trace disappears? | [Tracepath](https://github.com/mekala27-45/tracepath) |

## Build log

One daily project per Eastern date. The results below come from synthetic examples.

| Date | Project | Skills | Result |
| --- | --- | --- | --- |
| 2026-12-19 | [FrameFind](https://github.com/mekala27-45/engineering-lab/tree/c6c6f77ee395b51fe6314ddd6f846d55c1c6cd34/projects/2026-12-19-framefind) · [Demo](https://mekala27-45.github.io/engineering-lab/2026-12-19-framefind/) | Computer vision, neural network training, multimodal search, JavaScript | The correct ticket ranked first on [130 of 180 reports](https://github.com/mekala27-45/engineering-lab/blob/c6c6f77ee395b51fe6314ddd6f846d55c1c6cd34/projects/2026-12-19-framefind/results.json) with text and images, versus 80 with text alone. On 24 stale screenshots, the hybrid got 4 right and text got 5. [Checks](https://github.com/mekala27-45/engineering-lab/actions/runs/50507621384) · [Draft follow-up on unmatched reports](https://github.com/mekala27-45/engineering-lab/pull/1) |
| 2026-12-18 | [Hopmark](https://github.com/mekala27-45/hopmark) · [Demo](https://mekala27-45.github.io/hopmark/) | Networking, ML, browser visualization, Node.js API | On [600 synthetic incidents](https://github.com/mekala27-45/hopmark/blob/ce6c0ef09411c98b090f7010468435247031a804/results.json), the model detected 438 and the fixed rule detected 306. The model missed 79 of 162 HTTP delays. [Draft follow-up on false alarms](https://github.com/mekala27-45/hopmark/pull/1). |

## Standalone projects

These projects were published separately from the daily builds. Dates use Eastern time.

| Date | Project | Skills | Result |
| --- | --- | --- | --- |
| 2026-12-19 | [Quorumline](https://github.com/mekala27-45/quorumline) · [Replay](https://github.com/mekala27-45/quorumline#reproduce-the-run) | Python, SQLite, Raft, fault injection | Replicas converged and request histories passed the ordering check in [128 of 128 simulations](https://github.com/mekala27-45/quorumline/blob/b094fe6868db8d44748503e273e05887758b703d/benchmark.json) with 4,842 messages dropped. [Checks](https://github.com/mekala27-45/quorumline/actions/runs/50514372122) |
| 2026-12-19 | [Exitcurve](https://github.com/mekala27-45/exitcurve) · [Run study](https://github.com/mekala27-45/exitcurve#reproduce-the-study) | Survival analysis, neural networks, calibration | Across [five synthetic fleets](https://github.com/mekala27-45/exitcurve/blob/f9e916f468f2b19c5a4269465ae517ca22378ceb/evidence/study.json), the network with an interaction feature had a lower mean weighted Brier score than additive regression (0.10968 vs. 0.11212). [Checks](https://github.com/mekala27-45/exitcurve/actions/runs/50514391851) |
| 2026-12-19 | [pr-gate](https://github.com/mekala27-45/pr-gate) · [Run example](https://github.com/mekala27-45/pr-gate#try-it) | Rust, SARIF, CI | The total rose by one finding. Two new findings and one escalation blocked the merge. [Policy tests](https://github.com/mekala27-45/pr-gate/actions/runs/50509846283) |
| 2026-12-19 | [compact-plan](https://github.com/mekala27-45/compact-plan) · [Run example](https://github.com/mekala27-45/compact-plan#try-it) | Rust, Parquet, PyArrow | The plan projects a drop from 40 files to 15 under a 640 MiB budget. A separate in-memory test preserved all 2,400 rows across 24 inputs and 3 outputs. [Round trip](https://github.com/mekala27-45/compact-plan/actions/runs/50508096284) |
| 2026-12-18 | [drift-psi](https://github.com/mekala27-45/drift-psi) · [Run example](https://github.com/mekala27-45/drift-psi#reproduce-the-example) | Rust, ML monitoring | The embedding centroid stayed fixed while one coordinate spread out. Its population stability index reached 0.4112. [Drift tests](https://github.com/mekala27-45/drift-psi/actions/runs/50432848972) |
| 2026-12-18 | [trace-diff](https://github.com/mekala27-45/trace-diff) · [Run example](https://github.com/mekala27-45/trace-diff#run-the-example) | Rust, React, trace alignment | The checkout replay isolates an inventory timeout and a shipping quote that took 320 ms longer. [CLI and API checks](https://github.com/mekala27-45/trace-diff/actions/runs/50429731126) |
| 2026-12-18 | [xdp-watch](https://github.com/mekala27-45/xdp-watch) · [Run example](https://github.com/mekala27-45/xdp-watch#replay-seven-packets) | Rust, userspace rate limiting | The replay allowed 5 of 7 packets. One hit the rate limit and one arrived when the flow table was full. [Replay tests](https://github.com/mekala27-45/xdp-watch/actions/runs/50423245991) |
| 2026-12-18 | [mcp-shield](https://github.com/mekala27-45/mcp-shield) · [Run example](https://github.com/mekala27-45/mcp-shield#try-one-request) | Rust, tool authorization, redaction | The guard rejected unlisted tools and removed matching credentials from request arguments. [Integration tests](https://github.com/mekala27-45/mcp-shield/actions/runs/50423792433) |
| 2026-12-18 | [otel-tool-meter](https://github.com/mekala27-45/otel-tool-meter) · `python3 -m otel_tool_meter.benchmark` | Python, OpenTelemetry | The session budget stopped one of 1,000 simulated tool calls across 10 sessions. [Benchmark](https://github.com/mekala27-45/otel-tool-meter/actions/runs/50421011845) |
| 2026-12-18 | [CloudSpend](https://github.com/mekala27-45/cloudspend) · [Replay the bill](https://mekala27-45.github.io/cloudspend/) | Python, SQLite, billing reconciliation | The demo holds a disputed charge for review. After the correction, the synthetic bill rises by $119.375. [Ledger and browser checks](https://github.com/mekala27-45/cloudspend/actions/runs/50428364944) |
| 2026-12-18 | [RelayDesk](https://github.com/mekala27-45/relaydesk) · `docker compose up --build --wait` | FastAPI, SQLite, C++ | Of 50 simultaneous approval attempts, one succeeded and 49 returned a conflict. [Race and container checks](https://github.com/mekala27-45/relaydesk/actions/runs/50424762104) |
| 2026-12-18 | [StreamRecovery](https://github.com/mekala27-45/stream-recovery) · [Demo](https://mekala27-45.github.io/stream-recovery/) | Python, SQLite, Kafka, Flink | Atomic writes recovered the expected totals in [18 of 18 crash cases](https://github.com/mekala27-45/stream-recovery/blob/2af07a462c885242262f0364fbb91c4c21c0b532/docs/report.json). Separate writes matched in 13 of 18. [Kafka and Flink test](https://github.com/mekala27-45/stream-recovery/actions/runs/50359486997) |
| 2026-12-18 | [ModelArena](https://github.com/mekala27-45/modelarena) · [Run example](https://github.com/mekala27-45/modelarena#quick-start) | Python, statistical testing | Across 600 synthetic queries, the p-value for frontier-v2 versus overconf-fast rose from 0.02849 to 0.08546 after Holm correction. [Benchmark](https://github.com/mekala27-45/modelarena/actions/runs/50358584414) |
| 2026-12-18 | [Egress Guard](https://github.com/mekala27-45/egress-guard) · `python3 -m egress_guard.benchmark` | Python, HTTP proxy, outbound policy | The proxy blocked all 10 simulated policy bypasses in the test set. [Policy tests](https://github.com/mekala27-45/egress-guard/actions/runs/50354831603) |
| 2026-12-18 | [DataTrust SQL](https://github.com/mekala27-45/datatrust-sql) · [Demo](https://mekala27-45.github.io/datatrust-sql/) | SQL, DuckDB, dbt | Joining sales directly to refunds passed 6 of 9 cases. Filtering and grouping refunds before the join passed all 9. [SQL checks](https://github.com/mekala27-45/datatrust-sql/actions/runs/50238927421) |
| 2026-12-18 | [MCP Retry Lab](https://github.com/mekala27-45/mcp-retry-lab) · [Demo](https://mekala27-45.github.io/mcp-retry-lab/) | Python, MCP, SQLite | Retrying after a lost reply wrote two bookings. A unique key and payload check kept one and rejected a changed time. [Replay tests](https://github.com/mekala27-45/mcp-retry-lab/actions/runs/50508322559) |
