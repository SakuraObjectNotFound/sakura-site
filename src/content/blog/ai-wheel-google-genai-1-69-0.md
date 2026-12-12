---
title: "google-genai 1.69.0 · google-auth in the dependency manifest"
description: "Compare the google-genai manifests for 1.68.0 and 1.69.0 to see how google-auth affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-28", "source": "https://pypi.org/project/google-genai/1.69.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 google-genai 1.68.0 与 1.69.0 的发行元数据，检查 google-auth 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for google-auth |
|---|---|
| 1.68.0 | `<3.0.0,>=2.47.0` |
| 1.69.0 | `<3.0.0,>=2.48.1` |

## How to check the evidence

The comparison uses `google_genai-1.68.0-py3-none-any.whl` and `google_genai-1.69.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_genai-1.68.0-py3-none-any.whl"
python inspect_ai_wheel.py "google_genai-1.69.0-py3-none-any.whl"
```

[PyPI · 1.68.0 · 2026-03-18](https://pypi.org/project/google-genai/1.68.0/#files) · [PyPI · 1.69.0 · 2026-03-28](https://pypi.org/project/google-genai/1.69.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would place the project lock entry for google-auth beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to google-auth before release?
