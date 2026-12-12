---
title: "langchain-ollama 1.1.0 · ollama in the dependency manifest"
description: "Compare the langchain-ollama manifests for 1.0.1 and 1.1.0 to see how ollama affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/langchain-ollama/1.1.0/#files", "publisher": "langchain-ollama · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-ollama 1.0.1 与 1.1.0 的发行元数据，检查 ollama 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.0.1 with 1.1.0

Find `ollama` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.0.1 and 1.1.0. A dependency can also arrive through another package.

| Release | Declaration for ollama |
|---|---|
| 1.0.1 | `<1.0.0,>=0.6.0` |
| 1.1.0 | `<1.0.0,>=0.6.1` |

## Inspect both wheels

The comparison uses `langchain_ollama-1.0.1-py3-none-any.whl` and `langchain_ollama-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_ollama-1.0.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_ollama-1.1.0-py3-none-any.whl"
```

[PyPI · 1.0.1 · 2025-12-12](https://pypi.org/project/langchain-ollama/1.0.1/#files) · [PyPI · 1.1.0 · 2026-04-07](https://pypi.org/project/langchain-ollama/1.1.0/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would place the project lock entry for ollama beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `ollama`? What version would the resolver pick after the upgrade?
