<!-- profile-cards -->
<a href="https://mekala27-45.github.io/"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/hero-dark.svg"><img src="./profile/cards/hero-light.svg" width="100%" alt="Ajay Mekala | Software engineer building AI and data systems | New Jersey, USA"></picture></a>

## Software verification & networking

I build regression tests for Linux networking and distributed systems. My starting point is a requirement, a failure I can reproduce and an assertion that catches it.

**[XDP Watch · Replay the packet decisions](https://github.com/mekala27-45/xdp-watch#compare-two-table-sizes)**

Two flow tables each admitted **2 of 4 packets**. At 800 ms, only the larger table admitted flow B. At 1,000 ms, only the smaller table did. Checking each decision exposed a difference the totals hid. The Rust project uses offline replay and a loopback UDP relay.

- **[Tracepath](https://mekala27-45.github.io/tracepath/)** · Reconcile PostgreSQL receipts with OpenTelemetry spans to distinguish missing telemetry from failed requests.
- **[Trajectory](https://mekala27-45.github.io/trajectory/reliability/)** · Replay agent failures and check proposed fixes with hidden tests in isolated containers.

**Verification skills** · Python automation, Linux diagnostics, TCP/UDP, functional coverage, regression testing and CI/CD.

**Architecture study** · NVIDIA BlueField DPUs, SmartNIC packet paths, SR-IOV and hardware offload.

<a href="https://mekala27-45.github.io/writing"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/about-dark.svg"><img src="./profile/cards/about-light.svg" width="100%" alt="About Ajay Mekala. Recent public work across six repositories."></picture></a>

<a href="#skills"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/stack-dark.svg"><img src="./profile/cards/stack-light.svg" width="100%" alt="Python, TypeScript, JavaScript, Next.js, Node.js, FastAPI, .NET, Rust, PyTorch, pandas, PostgreSQL, Spark, Kafka, dbt, Docker, Git"></picture></a>

<picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/stats-dark.svg"><img src="./profile/cards/stats-light.svg" width="49%" alt="Public GitHub totals on 2026-12-19. Commits 2868, PRs 302, Issues 42, Stars 1, Repos 69"></picture> <picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/languages-dark.svg"><img src="./profile/cards/languages-light.svg" width="49%" alt="Code bytes across four featured repositories. HTML 50%, Python 36%, TypeScript 9%, Jupyter Notebook 2%, Other 3%"></picture>

<a href="https://github.com/mekala27-45#year-list-container"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/activity-dark.svg"><img src="./profile/cards/activity-light.svg" width="100%" alt="3,640 contributions 2025-12-14 / 2026-12-19. 17 days current streak Dec 3 - Dec 19. 17 days longest streak Dec 3 - Dec 19"></picture></a>

<a href="https://github.com/mekala27-45/mekala27-45/blob/main/PROJECTS.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/projects-dark.svg"><img src="./profile/cards/projects-light.svg" width="100%" alt="Selected projects"></picture></a>

<a href="https://github.com/mekala27-45/trajectory"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/trajectory-dark.svg"><img src="./profile/cards/trajectory-light.svg" width="49%" alt="trajectory. Compare coding agents on the same tasks and replay the failures. Python, LLM evaluation, OpenTelemetry"></picture></a> <a href="https://github.com/mekala27-45/hardcase"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/hardcase-dark.svg"><img src="./profile/cards/hardcase-light.svg" width="49%" alt="hardcase. Compare retrieval models on 300 held-out scientific queries. Python, Search, ONNX, INT8"></picture></a>

<a href="https://github.com/mekala27-45/frontdesk"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/frontdesk-dark.svg"><img src="./profile/cards/frontdesk-light.svg" width="49%" alt="frontdesk. Replay booking requests and check that retries create one appointment. Python, FastAPI, PostgreSQL, Next.js"></picture></a> <a href="https://github.com/mekala27-45/northstar"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/northstar-dark.svg"><img src="./profile/cards/northstar-light.svg" width="49%" alt="northstar. Explore 99,433 orders and check how refunds affect revenue. HTML, SQL, DuckDB, dbt"></picture></a>

<p align="center"><a href="https://mekala27-45.github.io/"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/portfolio-dark.svg"><img src="./profile/cards/portfolio-light.svg" width="23%" alt="Portfolio"></picture></a> <a href="https://github.com/mekala27-45"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/github-dark.svg"><img src="./profile/cards/github-light.svg" width="23%" alt="GitHub"></picture></a> <a href="https://www.linkedin.com/in/ajaymekala/"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/linkedin-dark.svg"><img src="./profile/cards/linkedin-light.svg" width="23%" alt="LinkedIn"></picture></a> <a href="mailto:mekalaajayk@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/email-dark.svg"><img src="./profile/cards/email-light.svg" width="23%" alt="Email"></picture></a></p>
<!-- /profile-cards -->

**[Browse the live demos](https://mekala27-45.github.io/#experiments)** · [Trace an agent error](https://mekala27-45.github.io/trajectory/agents/) · [Check a sales total](https://mekala27-45.github.io/sheetwise/) · [Review a Rust patch](https://mekala27-45.github.io/repopilot/)

<a name="skills"></a>
<details open>
<summary><strong>Skills</strong> · Networking, verification and software engineering</summary>

| Area | Skills and tools |
| --- | --- |
| **Linux and embedded systems** | `Linux administration` `Ubuntu` `Debian` `CentOS` `Enterprise Linux` `Virtualization` `Embedded systems` `Firmware validation` |
| **NVIDIA BlueField study** | `DPU and SmartNIC architecture` `SoC boot and firmware compatibility` `Host and Arm packet paths` `SR-IOV virtual functions` `Hardware offload counters` `MTU and VLAN troubleshooting` |
| **Networking** | `Layer 2-4 protocols` `DNS` `TCP` `UDP` `TLS` `HTTP` [`Network latency analysis`](https://github.com/mekala27-45/hopmark) |
| **Verification** | `Verification plans` `Functional coverage` `Code coverage` `Assertion-based verification` `Regression testing` `Non-functional testing` |
| **Test automation** | `pytest` `xUnit` `Test frameworks` `Verification utilities` `Execution monitoring` `CI/CD pipelines` `Software development lifecycle` |
| **Diagnostics** | `System-level debugging` `Failure analysis` `Performance testing` `Reliability testing` `Security validation` |
| **Languages** | `Python` `SQL` `TypeScript` `JavaScript` `C#` `C++` [`Rust`](https://github.com/mekala27-45/xdp-watch) |
| **Web and APIs** | [`FastAPI`](https://github.com/mekala27-45/frontdesk) `Pydantic` `Next.js` `Node.js` `Streamlit` `.NET` `ASP.NET Core` `Entity Framework Core` `REST APIs` |
| **AI and deep learning** | [`PyTorch`](https://github.com/mekala27-45/nanogpt-lab) `Transformers` `Fine-tuning` `Knowledge distillation` `Quantization` `ONNX` [`Computer vision`](https://github.com/mekala27-45/edge-vision) `Information retrieval` [`RAG`](https://github.com/mekala27-45/grounded-rag) [`Agent evaluation`](https://github.com/mekala27-45/trajectory) [`MCP access controls`](https://github.com/mekala27-45/mcp-llm-gateway) |
| **Machine learning** | `Feature engineering` `LightGBM` `XGBoost` [`Forecasting`](https://github.com/mekala27-45/pricepoint) `Cross-validation` `Drift detection` `MLflow` |
| **Data engineering** | [`PySpark`](https://github.com/mekala27-45/friction) `Databricks` `dbt` [`Kafka`](https://github.com/mekala27-45/stream-recovery) [`Flink`](https://github.com/mekala27-45/stream-recovery) `Parquet` `Data quality testing` |
| **Databases and analytics** | `PostgreSQL` `SQL Server` `SQLite` `DuckDB` `Snowflake` `pandas` `Polars` [`A/B testing`](https://github.com/mekala27-45/readout) `CUPED` `Tableau` `Power BI` [`Dashboards`](https://github.com/mekala27-45/northstar) |
| **Infrastructure** | `Git` `Docker` `GitHub Actions` `Terraform` `Azure App Service` [`OpenTelemetry`](https://github.com/mekala27-45/tracepath) `Distributed tracing` |

</details>

<details>
<summary><strong>Open source</strong> · 20 selected merges across 15 repositories</summary>

**[20 merged pull requests in 15 external repositories](https://github.com/mekala27-45/mekala27-45/blob/main/CONTRIBUTIONS.md)** · [Filter by topic](https://mekala27-45.github.io/contributions) · December 2026

| Project | What changed |
| --- | --- |
| [Google MCP Toolbox #847](https://github.com/googleapis/mcp-toolbox-sdk-python/pull/847) | Let the Python client recover after a failed handshake. Concurrent callers share one retry. |
| [XGBoost #12952](https://github.com/dmlc/xgboost/pull/12952) | Stopped the distributed Dask classifier from silently replacing a selected training objective. |
| [Feast #7288](https://github.com/feast-dev/feast/pull/7288) | Fixed a monitoring report that showed a maximum missing rate of 45% when one feature was 90% empty. |
| [Uber CausalML #1104](https://github.com/uber/causalml/pull/1104) | Rescaled bootstrap estimates for two uplift metrics. In simulations, coverage of 95% intervals rose from 61% to 94%. |

<details>
<summary>See the other 16 merged changes</summary>

| Project | What changed |
| --- | --- |
| [ByteDance DeerFlow #9046](https://github.com/bytedance/deer-flow/pull/9046) | Kept multiline prompts from pushing the model and token counts off the terminal status bar. |
| [Mozilla AI any-llm #1760](https://github.com/mozilla-ai/any-llm/pull/1760) | Fixed tool schemas that described lists of Pydantic objects as lists of strings. |
| [Mirascope #3082](https://github.com/Mirascope/mirascope/pull/3082) | Protected reusable response schemas from changes made by the Google SDK during a request. |
| [Opik #10167](https://github.com/comet-ml/opik/pull/10167) | Corrected five Python SDK examples whose metric scores, arguments or names differed from the code. |
| [LightRAG #5009](https://github.com/HKUDS/LightRAG/pull/5009) | Made blank evaluation settings use their defaults and rejected a zero concurrency limit that stalled runs. |
| [aeon #4151](https://github.com/aeon-toolkit/aeon/pull/4151) | Preserved fractional results when the Yeo–Johnson transform receives integer time series. |
| [Category Encoders #596](https://github.com/scikit-learn-contrib/category_encoders/pull/596) | Made Gray encoding respect the order of pandas categories so adjacent levels differ by one bit. |
| [Category Encoders #595](https://github.com/scikit-learn-contrib/category_encoders/pull/595) | Fixed cross-validation for continuous targets by choosing the fold strategy based on target type. |
| [Feast #7301](https://github.com/feast-dev/feast/pull/7301) | Aligned the dates shown in monitoring reports with the window actually queried when only an end date is given. |
| [Apache Iceberg #4661](https://github.com/apache/iceberg-python/pull/4661) | Made deletes match scans for non-null filters on floating-point columns containing NaN. |
| [dbt-duckdb #989](https://github.com/duckdb/dbt-duckdb/pull/989) | Added safe casting so an invalid value returns NULL without failing the entire query. |
| [dbt-duckdb #986](https://github.com/duckdb/dbt-duckdb/pull/986) | Kept incremental merges working when a model adds a column and the target table ignores schema changes. |
| [LanceDB #5484](https://github.com/lancedb/lancedb/pull/5484) | Fixed writes of JSON and map values when Python callers stream batches through an iterator. |
| [LightRAG #5155](https://github.com/HKUDS/LightRAG/pull/5155) | Kept multiline HTML tables in Markdown from breaking into unrelated paragraphs during document indexing. |
| [LightRAG #5083](https://github.com/HKUDS/LightRAG/pull/5083) | Recovered slide text when an unrecognized PowerPoint shape would otherwise stop the entire import. |
| [DeepTutor #3344](https://github.com/HKUDS/DeepTutor/pull/3344) | Extended case-insensitive note search to Unicode so a search for STRASSE also finds Straße. |

</details>

</details>

<details>
<summary><strong>Explore my work</strong> · Project demos, case studies and background</summary>

I build full-stack applications and AI systems. My work ranges from training transformers and running computer vision in a browser to securing agent tools and tracing network delays. I use data engineering and analytics to see where these systems fail and measure whether a fix helps.

Previously worked at Walmart and Tech Mahindra.

## Explore my work

| Area | Start here |
| --- | --- |
| AI, machine learning and deep learning | [Compare coding agents](https://mekala27-45.github.io/trajectory/reliability/) · [Inside a transformer](https://github.com/mekala27-45/nanogpt-lab) · [Computer vision in the browser](https://github.com/mekala27-45/edge-vision) |
| Full-stack software and automation | [Review a support case](https://github.com/mekala27-45/handoff) · [Replay a booking retry](https://mekala27-45.github.io/mcp-retry-lab/) |
| Security and networking | [Check an agent's permissions](https://github.com/mekala27-45/mcp-llm-gateway) · [Find a network slowdown](https://mekala27-45.github.io/hopmark/) |
| Data engineering and analytics | [Compare data pipelines](https://github.com/mekala27-45/friction) · [Explore 99,433 orders](https://mekala27-45.github.io/northstar/) |

[All projects by skill and recent builds](https://github.com/mekala27-45/mekala27-45/blob/main/PROJECTS.md)

## Projects you can try

**Source code** &nbsp; [Frontdesk](https://github.com/mekala27-45/frontdesk) · [Northstar](https://github.com/mekala27-45/northstar) · [Hardcase](https://github.com/mekala27-45/hardcase) · [Trajectory](https://github.com/mekala27-45/trajectory)

**[Compare agents in Trajectory](https://mekala27-45.github.io/trajectory/reliability/)** · Pick two runs on matching tasks, check the change in outcomes and replay a failure.

**[MCP Retry Lab](https://mekala27-45.github.io/mcp-retry-lab/)** · A booking goes through but the confirmation disappears. Replay the retry and compare the rows left in the database. [Install the Python package](https://github.com/mekala27-45/mcp-retry-lab/releases/tag/v0.1.0)

**[Check AI-generated SQL in Northstar](https://mekala27-45.github.io/northstar/sql-check/)** · See why a query that gets the total right for one order undercounts two equal payments.

**[DataTrust SQL](https://github.com/mekala27-45/datatrust-sql)** · A $100 sale with two refunds leaves $75. One query reports $175. [Trace the extra $100](https://mekala27-45.github.io/datatrust-sql/) and compare four queries across nine test cases.

## Case studies

- [How Feast turned 90% into 45%](https://mekala27-45.github.io/writing/feast-missing-values) · A monitor missed a nearly empty feature.
- [One retry for two callers](https://mekala27-45.github.io/writing/mcp-handshake-retry) · Two Python requests shared a failed connection. What should happen next?
- [Two totals on one receipt](https://mekala27-45.github.io/writing/pagebound-receipt-totals#receipt-review) · The number beside TOTAL and the next number in reading order differed by 5,000 IDR.

[All engineering notes](https://mekala27-45.github.io/writing) · [Pagebound work in progress](https://github.com/mekala27-45/pagebound/pull/1)

<details>
<summary>More projects in data engineering, forecasting and experimentation</summary>

- [Friction](https://github.com/mekala27-45/friction) compares two data pipelines using synthetic payments and logins.
- [Pricepoint](https://github.com/mekala27-45/pricepoint) tests a retail demand forecast against a simple baseline.
- [Readout](https://github.com/mekala27-45/readout) simulates how daily checks affect false positives in A/B tests.

</details>

---

**New Jersey, USA** · MS in Data Science, Montclair State University<br>
Open to opportunities in software, data, analytics and AI. [Get in touch](mailto:mekalaajayk@gmail.com)

</details>

<!-- profile-footer -->
<picture><source media="(prefers-color-scheme: dark)" srcset="./profile/cards/footer-dark.svg"><img src="./profile/cards/footer-light.svg" width="100%" alt="git push origin main. Everything up-to-date."></picture>
<!-- /profile-footer -->
