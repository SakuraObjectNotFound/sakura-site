---
title: "langgraph-checkpoint-sqlite 3.0.2 · langgraph-checkpoint in the dependency manifest"
description: "Compare the langgraph-checkpoint-sqlite manifests for 3.0.1 and 3.0.2 to see how langgraph-checkpoint affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-12", "source": "https://pypi.org/project/langgraph-checkpoint-sqlite/3.0.2/#files", "publisher": "langgraph-checkpoint-sqlite · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph-checkpoint-sqlite 3.0.1 与 3.0.2 的发行元数据，检查 langgraph-checkpoint 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 3.0.1 with 3.0.2

Find `langgraph-checkpoint` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.0.1 and 3.0.2. A dependency can also arrive through another package.

| Release | Declaration for langgraph-checkpoint |
|---|---|
| 3.0.1 | `<4.0.0,>=3` |
| 3.0.2 | `<5.0.0,>=3` |

## Inspect both wheels

The comparison uses `langgraph_checkpoint_sqlite-3.0.1-py3-none-any.whl` and `langgraph_checkpoint_sqlite-3.0.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.0.1-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.0.2-py3-none-any.whl"
```

[PyPI · 3.0.1 · 2025-12-09](https://pypi.org/project/langgraph-checkpoint-sqlite/3.0.1/#files) · [PyPI · 3.0.2 · 2026-01-12](https://pypi.org/project/langgraph-checkpoint-sqlite/3.0.2/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

Try `langgraph-checkpoint 4` as a boundary case. It satisfies the specifier in `langgraph-checkpoint-sqlite 3.0.2` and falls outside the one in 3.0.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langgraph-checkpoint` used with `langgraph-checkpoint-sqlite 3.0.2` meet both `<4.0.0,>=3` and `<5.0.0,>=3`? Which constraint could block a rollback?
