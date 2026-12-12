---
title: "sacrebleu 2.6.0 · the Python installation requirement"
description: "Compare the sacrebleu manifests for 2.5.1 and 2.6.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-12", "source": "https://pypi.org/project/sacrebleu/2.6.0/#files", "publisher": "sacrebleu · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 sacrebleu 2.5.1 与 2.6.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 2.5.1 with 2.6.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 2.5.1 | `>=3.8` |
| 2.6.0 | `>=3.9` |

## Inspect both wheels

The comparison uses `sacrebleu-2.5.1-py3-none-any.whl` and `sacrebleu-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sacrebleu-2.5.1-py3-none-any.whl"
python inspect_ai_wheel.py "sacrebleu-2.6.0-py3-none-any.whl"
```

[PyPI · 2.5.1 · 2025-01-03](https://pypi.org/project/sacrebleu/2.5.1/#files) · [PyPI · 2.6.0 · 2026-01-12](https://pypi.org/project/sacrebleu/2.6.0/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

Try `Python 3.8.0` as a boundary case. It satisfies the specifier in `sacrebleu 2.5.1` and falls outside the one in 2.6.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `sacrebleu 2.6.0` meet both `>=3.8` and `>=3.9`? Which constraint could block a rollback?
