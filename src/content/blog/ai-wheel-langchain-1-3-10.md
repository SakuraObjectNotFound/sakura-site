---
title: "langchain 1.3.10 · langgraph in the dependency manifest"
description: "Compare the langchain manifests for 1.3.9 and 1.3.10 to see how langgraph affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://pypi.org/project/langchain/1.3.10/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain 1.3.9 与 1.3.10 的发行元数据，检查 langgraph 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.3.9 with 1.3.10

Find `langgraph` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.3.9 and 1.3.10. A dependency can also arrive through another package.

| Release | Declaration for langgraph |
|---|---|
| 1.3.9 | `<1.3.0,>=1.2.4` |
| 1.3.10 | `<1.3.0,>=1.2.5` |

## Inspect both wheels

The comparison uses `langchain-1.3.9-py3-none-any.whl` and `langchain-1.3.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain-1.3.9-py3-none-any.whl"
python inspect_ai_wheel.py "langchain-1.3.10-py3-none-any.whl"
```

[PyPI · 1.3.9 · 2026-06-12](https://pypi.org/project/langchain/1.3.9/#files) · [PyPI · 1.3.10 · 2026-06-18](https://pypi.org/project/langchain/1.3.10/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would place the project lock entry for langgraph beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `langgraph`? What version would the resolver pick after the upgrade?
