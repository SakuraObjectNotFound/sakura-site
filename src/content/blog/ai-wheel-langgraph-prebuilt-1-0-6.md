---
title: "langgraph-prebuilt 1.0.6 · langgraph-checkpoint in the dependency manifest"
description: "Compare the langgraph-prebuilt manifests for 1.0.5 and 1.0.6 to see how langgraph-checkpoint affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-12", "source": "https://pypi.org/project/langgraph-prebuilt/1.0.6/#files", "publisher": "langgraph-prebuilt · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph-prebuilt 1.0.5 与 1.0.6 的发行元数据，检查 langgraph-checkpoint 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.0.5 with 1.0.6

Find `langgraph-checkpoint` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.0.5 and 1.0.6. A dependency can also arrive through another package.

| Release | Declaration for langgraph-checkpoint |
|---|---|
| 1.0.5 | `<4.0.0,>=2.1.0` |
| 1.0.6 | `<5.0.0,>=2.1.0` |

## Inspect both wheels

The comparison uses `langgraph_prebuilt-1.0.5-py3-none-any.whl` and `langgraph_prebuilt-1.0.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph_prebuilt-1.0.5-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_prebuilt-1.0.6-py3-none-any.whl"
```

[PyPI · 1.0.5 · 2025-11-20](https://pypi.org/project/langgraph-prebuilt/1.0.5/#files) · [PyPI · 1.0.6 · 2026-01-12](https://pypi.org/project/langgraph-prebuilt/1.0.6/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

Try `langgraph-checkpoint 4.0.0` as a boundary case. It satisfies the specifier in `langgraph-prebuilt 1.0.6` and falls outside the one in 1.0.5. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langgraph-checkpoint` used with `langgraph-prebuilt 1.0.6` meet both `<4.0.0,>=2.1.0` and `<5.0.0,>=2.1.0`? Which constraint could block a rollback?
