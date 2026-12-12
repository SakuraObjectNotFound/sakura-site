---
title: "google-adk 2.16.0 · google-genai in the dependency manifest"
description: "Compare the google-adk manifests for 2.15.1 and 2.16.0 to see how google-genai affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/google-adk/2.16.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 2.15.1 与 2.16.0 的发行元数据，检查 google-genai 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for google-genai |
|---|---|
| 2.15.1 | `<3,>=2.34` |
| 2.16.0 | `<4,>=2.34` |

## How to check the evidence

The comparison uses `google_adk-2.15.1-py3-none-any.whl` and `google_adk-2.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-2.15.1-py3-none-any.whl"
python inspect_ai_wheel.py "google_adk-2.16.0-py3-none-any.whl"
```

[PyPI · 2.15.1 · 2026-11-25](https://pypi.org/project/google-adk/2.15.1/#files) · [PyPI · 2.16.0 · 2026-12-03](https://pypi.org/project/google-adk/2.16.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

I would place the project lock entry for google-genai beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to google-genai before release?
