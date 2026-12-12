---
title: "openinference-semantic-conventions 0.1.43 · the Python installation requirement"
description: "Compare the openinference-semantic-conventions manifests for 0.1.42 and 0.1.43 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/openinference-semantic-conventions/0.1.43/#files", "publisher": "openinference-semantic-conventions · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-semantic-conventions 0.1.42 与 0.1.43 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.42 with 0.1.43

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.1.42 | `<3.15,>=3.10` |
| 0.1.43 | `<3.16,>=3.10` |

## Inspect both wheels

The comparison uses `openinference_semantic_conventions-0.1.42-py3-none-any.whl` and `openinference_semantic_conventions-0.1.43-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_semantic_conventions-0.1.42-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_semantic_conventions-0.1.43-py3-none-any.whl"
```

[PyPI · 0.1.42 · 2026-10-23](https://pypi.org/project/openinference-semantic-conventions/0.1.42/#files) · [PyPI · 0.1.43 · 2026-10-29](https://pypi.org/project/openinference-semantic-conventions/0.1.43/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?
