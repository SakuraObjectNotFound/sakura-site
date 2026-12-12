---
title: "sentence-transformers 5.2.1 · numpy in the dependency manifest"
description: "Compare the sentence-transformers manifests for 5.2.0 and 5.2.1 to see how numpy affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-26", "source": "https://pypi.org/project/sentence-transformers/5.2.1/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 sentence-transformers 5.2.0 与 5.2.1 的发行元数据，检查 numpy 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for numpy |
|---|---|
| 5.2.0 | not listed directly |
| 5.2.1 | any version |

## How to check the evidence

The comparison uses `sentence_transformers-5.2.0-py3-none-any.whl` and `sentence_transformers-5.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentence_transformers-5.2.0-py3-none-any.whl"
python inspect_ai_wheel.py "sentence_transformers-5.2.1-py3-none-any.whl"
```

[PyPI · 5.2.0 · 2025-12-11](https://pypi.org/project/sentence-transformers/5.2.0/#files) · [PyPI · 5.2.1 · 2026-01-26](https://pypi.org/project/sentence-transformers/5.2.1/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

I would place the project lock entry for numpy beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to numpy before release?
