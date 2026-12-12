---
title: "langchain-openai 1.1.11 · openai in the dependency manifest"
description: "Compare the langchain-openai manifests for 1.1.10 and 1.1.11 to see how openai affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-09", "source": "https://pypi.org/project/langchain-openai/1.1.11/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-openai 1.1.10 与 1.1.11 的发行元数据，检查 openai 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for openai |
|---|---|
| 1.1.10 | `<3.0.0,>=2.20.0` |
| 1.1.11 | `<3.0.0,>=2.26.0` |

## How to check the evidence

The comparison uses `langchain_openai-1.1.10-py3-none-any.whl` and `langchain_openai-1.1.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_openai-1.1.10-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.1.11-py3-none-any.whl"
```

[PyPI · 1.1.10 · 2026-02-17](https://pypi.org/project/langchain-openai/1.1.10/#files) · [PyPI · 1.1.11 · 2026-03-09](https://pypi.org/project/langchain-openai/1.1.11/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would place the project lock entry for openai beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to openai before release?
