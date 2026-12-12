---
title: "openinference-semantic-conventions 0.1.31 · the Python installation requirement"
description: "Compare the openinference-semantic-conventions manifests for 0.1.30 and 0.1.31 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-01", "source": "https://pypi.org/project/openinference-semantic-conventions/0.1.31/#files", "publisher": "openinference-semantic-conventions · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-semantic-conventions 0.1.30 与 0.1.31 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for Requires-Python |
|---|---|
| 0.1.30 | `<3.15,>=3.9` |
| 0.1.31 | `<3.15,>=3.10` |

## How to check the evidence

The comparison uses `openinference_semantic_conventions-0.1.30-py3-none-any.whl` and `openinference_semantic_conventions-0.1.31-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_semantic_conventions-0.1.30-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_semantic_conventions-0.1.31-py3-none-any.whl"
```

[PyPI · 0.1.30 · 2026-05-22](https://pypi.org/project/openinference-semantic-conventions/0.1.30/#files) · [PyPI · 0.1.31 · 2026-08-01](https://pypi.org/project/openinference-semantic-conventions/0.1.31/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to Requires-Python before release?
