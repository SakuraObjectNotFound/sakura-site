---
title: "torchmetrics 1.9.0 · the Python installation requirement"
description: "Compare the torchmetrics manifests for 1.8.2 and 1.9.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-09", "source": "https://pypi.org/project/torchmetrics/1.9.0/#files", "publisher": "torchmetrics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 torchmetrics 1.8.2 与 1.9.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.8.2 with 1.9.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 1.8.2 | `>=3.9` |
| 1.9.0 | `>=3.10` |

## Inspect both wheels

The comparison uses `torchmetrics-1.8.2-py3-none-any.whl` and `torchmetrics-1.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "torchmetrics-1.8.2-py3-none-any.whl"
python inspect_ai_wheel.py "torchmetrics-1.9.0-py3-none-any.whl"
```

[PyPI · 1.8.2 · 2025-09-03](https://pypi.org/project/torchmetrics/1.8.2/#files) · [PyPI · 1.9.0 · 2026-03-09](https://pypi.org/project/torchmetrics/1.9.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `torchmetrics 1.8.2` and falls outside the one in 1.9.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `torchmetrics 1.9.0` meet both `>=3.9` and `>=3.10`? Which constraint could block a rollback?
