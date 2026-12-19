# Engineering projects

[Profile](https://github.com/mekala27-45) · [Live portfolio](https://mekala27-45.github.io/) · [Open-source contributions](CONTRIBUTIONS.md)

## Choose a problem

| Area | Question | Code and evidence |
| --- | --- | --- |
| Applied AI and agents | Which tasks stop working when I switch coding agents? | [Trajectory](https://github.com/mekala27-45/trajectory) · [Compare two runs](https://mekala27-45.github.io/trajectory/reliability/) |
| Machine learning and search | Does fine-tuning rank relevant papers higher across 300 held-out queries? | [Hardcase](https://github.com/mekala27-45/hardcase) · [Try search](https://mekala27-45.github.io/hardcase/) |
| Deep learning | What changes when a decoder reuses previously computed keys and values? | [NanoGPT Lab](https://github.com/mekala27-45/nanogpt-lab) |
| Computer vision | Can a browser classify a photo without uploading it? | [EdgeVision](https://github.com/mekala27-45/edge-vision) |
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

Dates use Eastern time. Each entry links to a runnable example and the evidence behind the result.

| Date | Project | Skills | Result |
| --- | --- | --- | --- |
| 2026-12-19 | [FrameFind](https://github.com/mekala27-45/engineering-lab/tree/6cd4f2e8d0c94c832d84918fa08cd09007a36522/projects/2026-12-19-framefind) · [Demo](https://mekala27-45.github.io/engineering-lab/2026-12-19-framefind/) | Computer vision, neural network training, multimodal search, JavaScript | On [180 synthetic bug reports](https://github.com/mekala27-45/engineering-lab/blob/6cd4f2e8d0c94c832d84918fa08cd09007a36522/projects/2026-12-19-framefind/results.json), the correct ticket ranked first 130 times with the encoder and 80 with text alone. With stale screenshots, text alone found 5 of 24 and the hybrid found 4. [Checks](https://github.com/mekala27-45/engineering-lab/actions/runs/50505958313) |
| 2026-12-18 | [Hopmark](https://github.com/mekala27-45/hopmark) · [Demo](https://mekala27-45.github.io/hopmark/) | Networking, ML, browser visualization, Node.js API | On [600 synthetic incidents](https://github.com/mekala27-45/hopmark/blob/ce6c0ef09411c98b090f7010468435247031a804/results.json), the model detected 438 and the fixed rule detected 306. The model missed 79 of 162 HTTP delays. [Draft follow-up on false alarms](https://github.com/mekala27-45/hopmark/pull/1). |
| 2026-12-18 | [CloudSpend](https://github.com/mekala27-45/cloudspend) · [Replay the bill](https://mekala27-45.github.io/cloudspend/) | Python, SQLite, billing reconciliation | The demo holds a disputed charge for review. After the correction, the synthetic bill rises by $119.375. [Ledger and browser checks](https://github.com/mekala27-45/cloudspend/actions/runs/50428364944) |
| 2026-12-18 | [RelayDesk](https://github.com/mekala27-45/relaydesk) · `docker compose up --build --wait` | FastAPI, SQLite, C++ | Of 50 simultaneous approval attempts, one succeeded and 49 returned a conflict. [Race and container checks](https://github.com/mekala27-45/relaydesk/actions/runs/50424762104) |
