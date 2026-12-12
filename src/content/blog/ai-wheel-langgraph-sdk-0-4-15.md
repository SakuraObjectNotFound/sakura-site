---
title: "langgraph-sdk 0.4.15 · the Python installation requirement"
description: "Compare the langgraph-sdk manifests for 0.4.14 and 0.4.15 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/langgraph-sdk/0.4.15/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph-sdk 0.4.14 与 0.4.15 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.4.14 with 0.4.15

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.4.14 | `>=3.10` |
| 0.4.15 | `>=3.11` |

## Inspect both wheels

The comparison uses `langgraph_sdk-0.4.14-py3-none-any.whl` and `langgraph_sdk-0.4.15-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.4.14-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_sdk-0.4.15-py3-none-any.whl"
```

[PyPI · 0.4.14 · 2026-11-06](https://pypi.org/project/langgraph-sdk/0.4.14/#files) · [PyPI · 0.4.15 · 2026-12-10](https://pypi.org/project/langgraph-sdk/0.4.15/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `langgraph-sdk 0.4.14` and falls outside the one in 0.4.15. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `langgraph-sdk 0.4.15` meet both `>=3.10` and `>=3.11`? Which constraint could block a rollback?
