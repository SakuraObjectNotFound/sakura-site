---
title: "cerebras-cloud-sdk 2.0.0 · the Python installation requirement"
description: "Compare the cerebras-cloud-sdk manifests for 1.91.0 and 2.0.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-25", "source": "https://pypi.org/project/cerebras-cloud-sdk/2.0.0/#files", "publisher": "cerebras-cloud-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 cerebras-cloud-sdk 1.91.0 与 2.0.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.91.0 with 2.0.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 1.91.0 | `>=3.9` |
| 2.0.0 | `>=3.10` |

## Inspect both wheels

The comparison uses `cerebras_cloud_sdk-1.91.0-py3-none-any.whl` and `cerebras_cloud_sdk-2.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "cerebras_cloud_sdk-1.91.0-py3-none-any.whl"
python inspect_ai_wheel.py "cerebras_cloud_sdk-2.0.0-py3-none-any.whl"
```

[PyPI · 1.91.0 · 2026-07-16](https://pypi.org/project/cerebras-cloud-sdk/1.91.0/#files) · [PyPI · 2.0.0 · 2026-11-25](https://pypi.org/project/cerebras-cloud-sdk/2.0.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `cerebras-cloud-sdk 1.91.0` and falls outside the one in 2.0.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `cerebras-cloud-sdk 2.0.0` meet both `>=3.9` and `>=3.10`? Which constraint could block a rollback?
