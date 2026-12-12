---
title: "tritonclient 2.73.0 · the Python installation requirement"
description: "Compare the tritonclient manifests for 2.72.0 and 2.73.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/tritonclient/2.73.0/#files", "publisher": "tritonclient · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 tritonclient 2.72.0 与 2.73.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 2.72.0 with 2.73.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 2.72.0 | `>=3.12` |
| 2.73.0 | `>=3.9` |

## Inspect both wheels

The comparison uses `tritonclient-2.72.0-py3-none-any.whl` and `tritonclient-2.73.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "tritonclient-2.72.0-py3-none-any.whl"
python inspect_ai_wheel.py "tritonclient-2.73.0-py3-none-any.whl"
```

[PyPI · 2.72.0 · 2026-09-02](https://pypi.org/project/tritonclient/2.72.0/#files) · [PyPI · 2.73.0 · 2026-09-30](https://pypi.org/project/tritonclient/2.73.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `tritonclient 2.73.0` and falls outside the one in 2.72.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `tritonclient 2.73.0` meet both `>=3.12` and `>=3.9`? Which constraint could block a rollback?
