---
title: "langchain-google-genai 4.2.3 · langchain-core in the dependency manifest"
description: "Compare the langchain-google-genai manifests for 4.2.2 and 4.2.3 to see how langchain-core affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://pypi.org/project/langchain-google-genai/4.2.3/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-google-genai 4.2.2 与 4.2.3 的发行元数据，检查 langchain-core 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for langchain-core |
|---|---|
| 4.2.2 | `<2.0.0,>=1.2.29` |
| 4.2.3 | `<2.0.0,>=1.3.2` |

## How to check the evidence

The comparison uses `langchain_google_genai-4.2.2-py3-none-any.whl` and `langchain_google_genai-4.2.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.2.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_google_genai-4.2.3-py3-none-any.whl"
```

[PyPI · 4.2.2 · 2026-04-15](https://pypi.org/project/langchain-google-genai/4.2.2/#files) · [PyPI · 4.2.3 · 2026-05-21](https://pypi.org/project/langchain-google-genai/4.2.3/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would place the project lock entry for langchain-core beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to langchain-core before release?
