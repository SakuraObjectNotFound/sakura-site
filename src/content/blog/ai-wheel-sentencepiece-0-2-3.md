---
title: "sentencepiece 0.2.3 · the Python installation requirement"
description: "Compare the sentencepiece manifests for 0.2.2 and 0.2.3 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-05", "source": "https://pypi.org/project/sentencepiece/0.2.3/#files", "publisher": "sentencepiece · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 sentencepiece 0.2.2 与 0.2.3 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for Requires-Python |
|---|---|
| 0.2.2 | `>=3.9` |
| 0.2.3 | `>=3.10` |

## How to check the evidence

The comparison uses `sentencepiece-0.2.2-cp39-cp39-win_arm64.whl` and `sentencepiece-0.2.3-cp310-cp310-macosx_11_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentencepiece-0.2.2-cp39-cp39-win_arm64.whl"
python inspect_ai_wheel.py "sentencepiece-0.2.3-cp310-cp310-macosx_11_0_arm64.whl"
```

[PyPI · 0.2.2 · 2026-07-12](https://pypi.org/project/sentencepiece/0.2.2/#files) · [PyPI · 0.2.3 · 2026-11-05](https://pypi.org/project/sentencepiece/0.2.3/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to Requires-Python before release?
