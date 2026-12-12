---
title: "openinference-instrumentation-langchain 0.1.74 · openinference-instrumentation in the dependency manifest"
description: "Compare the openinference-instrumentation-langchain manifests for 0.1.73 and 0.1.74 to see how openinference-instrumentation affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-09-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-04", "source": "https://pypi.org/project/openinference-instrumentation-langchain/0.1.74/#files", "publisher": "openinference-instrumentation-langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-langchain 0.1.73 与 0.1.74 的发行元数据，检查 openinference-instrumentation 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.73 with 0.1.74

Find `openinference-instrumentation` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.73 and 0.1.74. A dependency can also arrive through another package.

| Release | Declaration for openinference-instrumentation |
|---|---|
| 0.1.73 | `>=0.1.59` |
| 0.1.74 | `>=0.1.60` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_langchain-0.1.73-py3-none-any.whl` and `openinference_instrumentation_langchain-0.1.74-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.73-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.74-py3-none-any.whl"
```

[PyPI · 0.1.73 · 2026-08-28](https://pypi.org/project/openinference-instrumentation-langchain/0.1.73/#files) · [PyPI · 0.1.74 · 2026-09-04](https://pypi.org/project/openinference-instrumentation-langchain/0.1.74/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `openinference-instrumentation 0.1.59` as a boundary case. It satisfies the specifier in `openinference-instrumentation-langchain 0.1.73` and falls outside the one in 0.1.74. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-instrumentation` used with `openinference-instrumentation-langchain 0.1.74` meet both `>=0.1.59` and `>=0.1.60`? Which constraint could block a rollback?
