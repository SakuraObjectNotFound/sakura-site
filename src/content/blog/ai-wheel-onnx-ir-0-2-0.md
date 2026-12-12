---
title: "onnx-ir 0.2.0 · sympy in the dependency manifest"
description: "Compare the onnx-ir manifests for 0.1.16 and 0.2.0 to see how sympy affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/onnx-ir/0.2.0/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 onnx-ir 0.1.16 与 0.2.0 的发行元数据，检查 sympy 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.16 with 0.2.0

Find `sympy` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.16 and 0.2.0. A dependency can also arrive through another package.

| Release | Declaration for sympy |
|---|---|
| 0.1.16 | not listed directly |
| 0.2.0 | `>=1.13` |

## Inspect both wheels

The comparison uses `onnx_ir-0.1.16-py3-none-any.whl` and `onnx_ir-0.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "onnx_ir-0.1.16-py3-none-any.whl"
python inspect_ai_wheel.py "onnx_ir-0.2.0-py3-none-any.whl"
```

[PyPI · 0.1.16 · 2026-02-09](https://pypi.org/project/onnx-ir/0.1.16/#files) · [PyPI · 0.2.0 · 2026-02-24](https://pypi.org/project/onnx-ir/0.2.0/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`onnx-ir 0.2.0` lists `sympy` as a direct dependency. I would check the 0.1.16 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `onnx-ir 0.2.0`, which package in your environment sets the tightest constraint on `sympy`? What version would the resolver pick after the upgrade?
