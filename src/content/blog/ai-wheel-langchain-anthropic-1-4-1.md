---
title: "langchain-anthropic 1.4.1 · anthropic in the dependency manifest"
description: "Compare the langchain-anthropic manifests for 1.4.0 and 1.4.1 to see how anthropic affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-17", "source": "https://pypi.org/project/langchain-anthropic/1.4.1/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-anthropic 1.4.0 与 1.4.1 的发行元数据，检查 anthropic 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.4.0 with 1.4.1

Find `anthropic` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.4.0 and 1.4.1. A dependency can also arrive through another package.

| Release | Declaration for anthropic |
|---|---|
| 1.4.0 | `<1.0.0,>=0.85.0` |
| 1.4.1 | `<1.0.0,>=0.96.0` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.4.0-py3-none-any.whl` and `langchain_anthropic-1.4.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.4.0-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.4.1-py3-none-any.whl"
```

[PyPI · 1.4.0 · 2026-03-17](https://pypi.org/project/langchain-anthropic/1.4.0/#files) · [PyPI · 1.4.1 · 2026-04-17](https://pypi.org/project/langchain-anthropic/1.4.1/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would place the project lock entry for anthropic beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `anthropic`? What version would the resolver pick after the upgrade?
