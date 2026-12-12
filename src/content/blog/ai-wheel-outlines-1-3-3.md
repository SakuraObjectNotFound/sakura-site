---
title: "outlines 1.3.3 · jsonpath-ng in the dependency manifest"
description: "Compare the outlines manifests for 1.3.2 and 1.3.3 to see how jsonpath-ng affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://pypi.org/project/outlines/1.3.3/#files", "publisher": "outlines · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 outlines 1.3.2 与 1.3.3 的发行元数据，检查 jsonpath-ng 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for jsonpath-ng |
|---|---|
| 1.3.2 | any version |
| 1.3.3 | not listed directly |

## How to check the evidence

The comparison uses `outlines-1.3.2-py3-none-any.whl` and `outlines-1.3.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "outlines-1.3.2-py3-none-any.whl"
python inspect_ai_wheel.py "outlines-1.3.3-py3-none-any.whl"
```

[PyPI · 1.3.2 · 2026-07-20](https://pypi.org/project/outlines/1.3.2/#files) · [PyPI · 1.3.3 · 2026-08-06](https://pypi.org/project/outlines/1.3.3/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would place the project lock entry for jsonpath-ng beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to jsonpath-ng before release?
