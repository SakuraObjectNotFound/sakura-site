---
title: "semantic-kernel 1.42.0 · pydantic in the dependency manifest"
description: "Compare the semantic-kernel manifests for 1.41.3 and 1.42.0 to see how pydantic affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/semantic-kernel/1.42.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 semantic-kernel 1.41.3 与 1.42.0 的发行元数据，检查 pydantic 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for pydantic |
|---|---|
| 1.41.3 | `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0` |
| 1.42.0 | `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.14,>=2.0` |

## How to check the evidence

The comparison uses `semantic_kernel-1.41.3-py3-none-any.whl` and `semantic_kernel-1.42.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.41.3-py3-none-any.whl"
python inspect_ai_wheel.py "semantic_kernel-1.42.0-py3-none-any.whl"
```

[PyPI · 1.41.3 · 2026-04-28](https://pypi.org/project/semantic-kernel/1.41.3/#files) · [PyPI · 1.42.0 · 2026-05-14](https://pypi.org/project/semantic-kernel/1.42.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would place the project lock entry for pydantic beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to pydantic before release?
