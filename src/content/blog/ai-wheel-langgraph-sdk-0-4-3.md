---
title: "langgraph-sdk 0.4.3 · websockets in the dependency manifest"
description: "Compare the langgraph-sdk manifests for 0.4.2 and 0.4.3 to see how websockets affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://pypi.org/project/langgraph-sdk/0.4.3/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph-sdk 0.4.2 与 0.4.3 的发行元数据，检查 websockets 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for websockets |
|---|---|
| 0.4.2 | `<16,>=14` |
| 0.4.3 | `<17,>=14` |

## How to check the evidence

The comparison uses `langgraph_sdk-0.4.2-py3-none-any.whl` and `langgraph_sdk-0.4.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.4.2-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_sdk-0.4.3-py3-none-any.whl"
```

[PyPI · 0.4.2 · 2026-06-01](https://pypi.org/project/langgraph-sdk/0.4.2/#files) · [PyPI · 0.4.3 · 2026-08-19](https://pypi.org/project/langgraph-sdk/0.4.3/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would place the project lock entry for websockets beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to websockets before release?
