---
title: "openinference-instrumentation-langchain 0.1.72 · openinference-semantic-conventions in the dependency manifest"
description: "Compare the openinference-instrumentation-langchain manifests for 0.1.71 and 0.1.72 to see how openinference-semantic-conventions affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://pypi.org/project/openinference-instrumentation-langchain/0.1.72/#files", "publisher": "openinference-instrumentation-langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation-langchain 0.1.71 与 0.1.72 的发行元数据，检查 openinference-semantic-conventions 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.71 with 0.1.72

Find `openinference-semantic-conventions` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.71 and 0.1.72. A dependency can also arrive through another package.

| Release | Declaration for openinference-semantic-conventions |
|---|---|
| 0.1.71 | `>=0.1.31` |
| 0.1.72 | `>=0.1.33` |

## Inspect both wheels

The comparison uses `openinference_instrumentation_langchain-0.1.71-py3-none-any.whl` and `openinference_instrumentation_langchain-0.1.72-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.71-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.72-py3-none-any.whl"
```

[PyPI · 0.1.71 · 2026-08-24](https://pypi.org/project/openinference-instrumentation-langchain/0.1.71/#files) · [PyPI · 0.1.72 · 2026-08-25](https://pypi.org/project/openinference-instrumentation-langchain/0.1.72/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

Try `openinference-semantic-conventions 0.1.31` as a boundary case. It satisfies the specifier in `openinference-instrumentation-langchain 0.1.71` and falls outside the one in 0.1.72. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `openinference-semantic-conventions` used with `openinference-instrumentation-langchain 0.1.72` meet both `>=0.1.31` and `>=0.1.33`? Which constraint could block a rollback?
