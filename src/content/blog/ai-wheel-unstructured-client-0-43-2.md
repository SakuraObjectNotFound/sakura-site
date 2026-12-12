---
title: "unstructured-client 0.43.2 · the Python installation requirement"
description: "Compare the unstructured-client manifests for 0.42.12 and 0.43.2 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-04", "source": "https://pypi.org/project/unstructured-client/0.43.2/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 unstructured-client 0.42.12 与 0.43.2 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.42.12 with 0.43.2

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.42.12 | `>=3.9.2` |
| 0.43.2 | `>=3.11` |

## Inspect both wheels

The comparison uses `unstructured_client-0.42.12-py3-none-any.whl` and `unstructured_client-0.43.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unstructured_client-0.42.12-py3-none-any.whl"
python inspect_ai_wheel.py "unstructured_client-0.43.2-py3-none-any.whl"
```

[PyPI · 0.42.12 · 2026-03-25](https://pypi.org/project/unstructured-client/0.42.12/#files) · [PyPI · 0.43.2 · 2026-04-04](https://pypi.org/project/unstructured-client/0.43.2/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?
