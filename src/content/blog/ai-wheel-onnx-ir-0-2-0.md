---
title: "onnx-ir 0.2.0 · sympy in the dependency manifest"
description: "Find the seat in your lockfile, then check the new guest list. In onnx-ir, sympy went from “no direct entry” in 0.1.16 to “>=1.13” in 0.2.0."
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/onnx-ir/0.2.0/#files", "publisher": "onnx-ir · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "先在锁文件里找座位，再看新版的名单。onnx-ir 0.1.16 → 0.2.0，sympy 的声明从「未列入直接依赖」变为「>=1.13」。"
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
