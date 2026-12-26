# Open source contributions

**28 pull requests merged across 18 external repositories** · December 2026

I like investigating bugs that leave the output looking plausible. In Feast, a dashboard could show 45% missing data when a feature was 90% empty. In XGBoost, a classifier could finish training with the wrong objective.

[AI tools](#ai-tools) · [Machine learning](#machine-learning) · [Data engineering](#data-engineering) · [Document processing](#document-processing)

## AI tools

| Pull request | What changed |
| --- | --- |
| [Google MCP Toolbox #847](https://github.com/googleapis/mcp-toolbox-sdk-python/pull/847) | Let the Python client recover after a failed handshake. Concurrent callers share one retry. |
| [ByteDance DeerFlow #9046](https://github.com/bytedance/deer-flow/pull/9046) | Kept multiline prompts from pushing the model and token counts off the terminal status bar. |
| [Mozilla AI any-llm #1760](https://github.com/mozilla-ai/any-llm/pull/1760) | Fixed tool schemas that described lists of Pydantic objects as lists of strings. |
| [Mirascope #3082](https://github.com/Mirascope/mirascope/pull/3082) | Protected reusable response schemas from changes made by the Google SDK during a request. |
| [Opik #10167](https://github.com/comet-ml/opik/pull/10167) | Corrected five Python SDK examples whose metric scores, arguments or names differed from the code. |
| [LightRAG #5009](https://github.com/HKUDS/LightRAG/pull/5009) | Made blank evaluation settings use their defaults and rejected a zero concurrency limit that stalled runs. |

## Machine learning

| Pull request | What changed |
| --- | --- |
| [DoWhy #1898](https://github.com/py-why/dowhy/pull/1898) | Made the significance test evaluate the reported average effect when a regression includes effect modifiers. |
| [DoWhy #1897](https://github.com/py-why/dowhy/pull/1897) | Preserved the requested treatment and control values when bootstrapping the null distribution. |
| [Hugging Face Sentence Transformers #4548](https://github.com/huggingface/sentence-transformers/pull/4548) | Prevented sparse encoder training from requesting more active features than a small model has available. |
| [Nixtla utilsforecast #390](https://github.com/Nixtla/utilsforecast/pull/390) | Separated nanosecond overflow from valid microsecond dates in the offset tests. |
| [Nixtla utilsforecast #387](https://github.com/Nixtla/utilsforecast/pull/387) | Reported mismatched category IDs before a pandas 3 warning could hide the offending values. |
| [Nixtla utilsforecast #359](https://github.com/Nixtla/utilsforecast/pull/359) | Kept forecast steps aligned when an observation was missing. If step 2 has no result, steps 3 and 4 keep their original numbers. |
| [Uber CausalML #1104](https://github.com/uber/causalml/pull/1104) | Rescaled bootstrap estimates for two uplift metrics. In simulations, coverage of 95% intervals rose from 61% to 94%. |
| [aeon #4151](https://github.com/aeon-toolkit/aeon/pull/4151) | Preserved fractional results when the Yeo–Johnson transform receives integer time series. |
| [Category Encoders #596](https://github.com/scikit-learn-contrib/category_encoders/pull/596) | Made Gray encoding respect the order of pandas categories so adjacent levels differ by one bit. |
| [Category Encoders #595](https://github.com/scikit-learn-contrib/category_encoders/pull/595) | Fixed cross-validation for continuous targets by choosing the fold strategy based on target type. |
| [XGBoost #12952](https://github.com/dmlc/xgboost/pull/12952) | Stopped the distributed Dask classifier from silently replacing a selected training objective. |

## Data engineering

| Pull request | What changed |
| --- | --- |
| [Feast #7327](https://github.com/feast-dev/feast/pull/7327) | Fixed Arrow conversion for UUID lists and sets when the first collection is empty. |
| [dbt-duckdb #1056](https://github.com/duckdb/dbt-duckdb/pull/1056) | Kept spaces and hyphens in Python model aliases from breaking SQL that references the temporary dataframe. |
| [Feast #7288](https://github.com/feast-dev/feast/pull/7288) | Fixed a monitoring report that showed a maximum missing rate of 45% when one feature was 90% empty. |
| [Feast #7301](https://github.com/feast-dev/feast/pull/7301) | Aligned the dates shown in monitoring reports with the window actually queried when only an end date is given. |
| [Apache Iceberg #4661](https://github.com/apache/iceberg-python/pull/4661) | Made deletes match scans for non-null filters on floating-point columns containing NaN. |
| [dbt-duckdb #989](https://github.com/duckdb/dbt-duckdb/pull/989) | Added safe casting so an invalid value returns NULL without failing the entire query. |
| [dbt-duckdb #986](https://github.com/duckdb/dbt-duckdb/pull/986) | Kept incremental merges working when a model adds a column and the target table ignores schema changes. |
| [LanceDB #5484](https://github.com/lancedb/lancedb/pull/5484) | Fixed writes of JSON and map values when Python callers stream batches through an iterator. |

## Document processing

| Pull request | What changed |
| --- | --- |
| [LightRAG #5155](https://github.com/HKUDS/LightRAG/pull/5155) | Kept multiline HTML tables in Markdown from breaking into unrelated paragraphs during document indexing. |
| [LightRAG #5083](https://github.com/HKUDS/LightRAG/pull/5083) | Recovered slide text when an unrecognized PowerPoint shape would otherwise stop the entire import. |
| [DeepTutor #3344](https://github.com/HKUDS/DeepTutor/pull/3344) | Extended case-insensitive note search to Unicode so a search for STRASSE also finds Straße. |

---

[View live merge history](https://github.com/search?q=is%3Apr+is%3Amerged+author%3Amekala27-45+is%3Apublic+-user%3Amekala27-45&type=pullrequests) · [GitHub profile](https://github.com/mekala27-45) · [Portfolio](https://mekala27-45.github.io/)
