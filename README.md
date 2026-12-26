[![Ajay Mekala | Software engineer working on networking, verification, data and AI](./profile/engineering.svg)](https://mekala27-45.github.io/)

**[Portfolio](https://mekala27-45.github.io/)** · [Projects](#selected-projects) · [Open source](#open-source) · [Skills](#skills) · [Writing](#case-studies) · [LinkedIn](https://www.linkedin.com/in/ajaymekala/)

I build software for Linux networking, data systems and AI evaluation. I like finding the bug that survives a passing test.

## Selected projects

### [XDP Watch](https://github.com/mekala27-45/xdp-watch) · Networking and verification

**Both rate limiters passed two packets out of four. Only one packet passed both.**

XDP Watch replays the same trace through two flow tables in Rust. At 800 ms, only the larger table let flow B through. At 1,000 ms, only the smaller table did. A test that checked the total would have missed the difference.

[Compare the decisions](https://github.com/mekala27-45/xdp-watch#compare-two-table-sizes) · [Read the four-packet input](https://github.com/mekala27-45/xdp-watch/blob/main/examples/capacity.txt) · [Inspect the Rust code](https://github.com/mekala27-45/xdp-watch/blob/main/src/compare.rs)

| Project | What I found |
| --- | --- |
| **[Rankshift](https://github.com/mekala27-45/rankshift)** | A fine-tuned encoder improved mean search quality, yet **21 of 300 queries got worse**. [Inspect the losses and set a release threshold](https://mekala27-45.github.io/rankshift/) |
| **[Trajectory](https://github.com/mekala27-45/trajectory)** | In 120 recorded runs, **29 of 70** passing runs included an invalid tool call. [Trace an agent error](https://mekala27-45.github.io/trajectory/agents/) |
| **[Frontdesk](https://github.com/mekala27-45/frontdesk)** | When 50 requests competed for one appointment in a local test, PostgreSQL recorded **one booking**. [Inspect the test](https://github.com/mekala27-45/frontdesk#the-scheduling-proof) |
| **[Hardcase](https://github.com/mekala27-45/hardcase)** | Fine-tuning moved mean nDCG@10 from **0.6451 to 0.6602** on 300 held-out queries. [Compare rankings](https://mekala27-45.github.io/hardcase/) |
| **[Northstar](https://github.com/mekala27-45/northstar)** | In a dataset of **99,433 orders**, sparse coverage made the latest weeks hard to compare. [Check weekly sales](https://mekala27-45.github.io/northstar/) |

[Browse all demos](https://mekala27-45.github.io/#experiments) · [Check a sales total](https://mekala27-45.github.io/sheetwise/) · [Review a Rust patch](https://mekala27-45.github.io/repopilot/)

## Open source

**[28 selected merges across 18 external repositories](https://github.com/mekala27-45/mekala27-45/blob/main/CONTRIBUTIONS.md)** · [Filter by topic](https://mekala27-45.github.io/contributions) · December 2026

| Project | What changed |
| --- | --- |
| [Google MCP Toolbox #847](https://github.com/googleapis/mcp-toolbox-sdk-python/pull/847) | Let the Python client recover after a failed handshake. Concurrent callers share one retry. |
| [XGBoost #12952](https://github.com/dmlc/xgboost/pull/12952) | Stopped the distributed Dask classifier from silently replacing a selected training objective. |
| [Feast #7288](https://github.com/feast-dev/feast/pull/7288) | Fixed a monitoring report that showed a maximum missing rate of 45% when one feature was 90% empty. |
| [Uber CausalML #1104](https://github.com/uber/causalml/pull/1104) | Rescaled bootstrap estimates for two uplift metrics. In simulations, coverage of 95% intervals rose from 61% to 94%. |

<details>
<summary>Show 24 more merged changes</summary>

| Project | What changed |
| --- | --- |
| [Feast #7327](https://github.com/feast-dev/feast/pull/7327) | Fixed Arrow conversion for UUID lists and sets when the first collection is empty. |
| [dbt-duckdb #1056](https://github.com/duckdb/dbt-duckdb/pull/1056) | Kept spaces and hyphens in Python model aliases from breaking SQL that references the temporary dataframe. |
| [DoWhy #1898](https://github.com/py-why/dowhy/pull/1898) | Made the significance test evaluate the reported average effect when a regression includes effect modifiers. |
| [DoWhy #1897](https://github.com/py-why/dowhy/pull/1897) | Preserved the requested treatment and control values when bootstrapping the null distribution. |
| [Hugging Face Sentence Transformers #4548](https://github.com/huggingface/sentence-transformers/pull/4548) | Prevented sparse encoder training from requesting more active features than a small model has available. |
| [Nixtla utilsforecast #390](https://github.com/Nixtla/utilsforecast/pull/390) | Separated nanosecond overflow from valid microsecond dates in the offset tests. |
| [Nixtla utilsforecast #387](https://github.com/Nixtla/utilsforecast/pull/387) | Reported mismatched category IDs before a pandas 3 warning could hide the offending values. |
| [Nixtla utilsforecast #359](https://github.com/Nixtla/utilsforecast/pull/359) | Kept forecast steps aligned when an observation was missing. If step 2 has no result, steps 3 and 4 keep their original numbers. |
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

## Skills

**Networking and verification** · Python automation, Linux diagnostics, TCP/UDP, functional coverage, regression testing and CI/CD. XDP Watch supports offline replay and a loopback UDP relay.

- **[Tracepath](https://mekala27-45.github.io/tracepath/)** · Reconcile PostgreSQL receipts with OpenTelemetry spans to distinguish missing telemetry from failed requests.
- **[Trajectory](https://mekala27-45.github.io/trajectory/reliability/)** · Replay agent failures and check proposed fixes with hidden tests in isolated containers.

**NVIDIA BlueField architecture study** · I’m studying how packets move between the host and Arm cores, and how to use offload counters to check the path.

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

## Case studies

- [How Feast turned 90% into 45%](https://mekala27-45.github.io/writing/feast-missing-values) · A monitor missed a nearly empty feature.
- [One retry for two callers](https://mekala27-45.github.io/writing/mcp-handshake-retry) · Two Python requests shared a failed connection. What should happen next?
- [Two totals on one receipt](https://mekala27-45.github.io/writing/pagebound-receipt-totals#receipt-review) · The number beside TOTAL and the next number in reading order differed by 5,000 IDR.

[All engineering notes](https://mekala27-45.github.io/writing) · [Pagebound receipt review](https://github.com/mekala27-45/pagebound#review-receipt-totals-before-export)

<details>
<summary><strong>More projects</strong> · Browse by skill, demo or source code</summary>

| Area | Start here |
| --- | --- |
| AI, machine learning and deep learning | [Compare coding agents](https://mekala27-45.github.io/trajectory/reliability/) · [Inside a transformer](https://github.com/mekala27-45/nanogpt-lab) · [Computer vision in the browser](https://github.com/mekala27-45/edge-vision) |
| Full-stack software and automation | [Review a support case](https://github.com/mekala27-45/handoff) · [Replay a booking retry](https://mekala27-45.github.io/mcp-retry-lab/) |
| Security and networking | [Check an agent's permissions](https://github.com/mekala27-45/mcp-llm-gateway) · [Find a network slowdown](https://mekala27-45.github.io/hopmark/) |
| Data engineering and analytics | [Compare data pipelines](https://github.com/mekala27-45/friction) · [Explore 99,433 orders](https://mekala27-45.github.io/northstar/) |

[All projects by skill and recent builds](https://github.com/mekala27-45/mekala27-45/blob/main/PROJECTS.md)

### More demos

**Source code** &nbsp; [Frontdesk](https://github.com/mekala27-45/frontdesk) · [Northstar](https://github.com/mekala27-45/northstar) · [Hardcase](https://github.com/mekala27-45/hardcase) · [Trajectory](https://github.com/mekala27-45/trajectory)

**[Compare agents in Trajectory](https://mekala27-45.github.io/trajectory/reliability/)** · Pick two runs on matching tasks, check the change in outcomes and replay a failure.

**[MCP Retry Lab](https://mekala27-45.github.io/mcp-retry-lab/)** · A booking goes through but the confirmation disappears. Replay the retry and compare the rows left in the database. [Install the Python package](https://github.com/mekala27-45/mcp-retry-lab/releases/tag/v0.1.0)

**[Check AI-generated SQL in Northstar](https://mekala27-45.github.io/northstar/sql-check/)** · See why a query that gets the total right for one order undercounts two equal payments.

**[DataTrust SQL](https://github.com/mekala27-45/datatrust-sql)** · A $100 sale with two refunds leaves $75. One query reports $175. [Trace the extra $100](https://mekala27-45.github.io/datatrust-sql/) and compare four queries across nine test cases.

<details>
<summary>More projects in data engineering, forecasting and experimentation</summary>

- [Friction](https://github.com/mekala27-45/friction) compares two data pipelines using synthetic payments and logins.
- [Pricepoint](https://github.com/mekala27-45/pricepoint) tests a retail demand forecast against a simple baseline.
- [Readout](https://github.com/mekala27-45/readout) simulates how daily checks affect false positives in A/B tests.

</details>

</details>

---

**New Jersey, USA** · MS in Data Science, Montclair State University<br>
Open to opportunities in software, networking, data and AI.

Previously worked at Walmart and Tech Mahindra.

[Email me](mailto:mekalaajayk@gmail.com) · [Contact](https://mekala27-45.github.io/#contact) · [Back to projects](#selected-projects)
