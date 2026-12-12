---
title: "guidance 0.3.1 · the Python installation requirement"
description: "Compare the guidance manifests for 0.3.0 and 0.3.1 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-03", "source": "https://pypi.org/project/guidance/0.3.1/#files", "publisher": "guidance · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 guidance 0.3.0 与 0.3.1 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.3.0 with 0.3.1

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.3.0 | `>=3.9` |
| 0.3.1 | `>=3.10` |

## Inspect both wheels

The comparison uses `guidance-0.3.0-py3-none-any.whl` and `guidance-0.3.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "guidance-0.3.0-py3-none-any.whl"
python inspect_ai_wheel.py "guidance-0.3.1-py3-none-any.whl"
```

[PyPI · 0.3.0 · 2025-09-09](https://pypi.org/project/guidance/0.3.0/#files) · [PyPI · 0.3.1 · 2026-02-03](https://pypi.org/project/guidance/0.3.1/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `guidance 0.3.0` and falls outside the one in 0.3.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `guidance 0.3.1` meet both `>=3.9` and `>=3.10`? Which constraint could block a rollback?
