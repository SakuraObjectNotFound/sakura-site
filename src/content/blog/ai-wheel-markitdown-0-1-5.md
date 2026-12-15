---
title: "markitdown 0.1.5 · onnxruntime in the dependency manifest"
description: "An environment is a group photo. Direct dependencies are just the front row. In markitdown, onnxruntime went from “<=1.20.1 if sys_platform == \"win32\"” in 0.1.4 to “no direct entry” in 0.1.5."
pubDate: 2026-02-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-20", "source": "https://pypi.org/project/markitdown/0.1.5/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "装好的环境像张合影，直接依赖只是前排。markitdown 0.1.4 → 0.1.5，onnxruntime 的声明从「<=1.20.1 if sys_platform == \"win32\"」变为「未列入直接依赖」。"
updatedDate: 2026-12-12
---

## Comparing 0.1.4 with 0.1.5

Find `onnxruntime` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.4 and 0.1.5. A dependency can also arrive through another package.

| Release | Declaration for onnxruntime |
|---|---|
| 0.1.4 | `<=1.20.1 if sys_platform == "win32"` |
| 0.1.5 | not listed directly |

## Inspect both wheels

The comparison uses `markitdown-0.1.4-py3-none-any.whl` and `markitdown-0.1.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "markitdown-0.1.4-py3-none-any.whl"
python inspect_ai_wheel.py "markitdown-0.1.5-py3-none-any.whl"
```

[PyPI · 0.1.4 · 2025-12-01](https://pypi.org/project/markitdown/0.1.4/#files) · [PyPI · 0.1.5 · 2026-02-20](https://pypi.org/project/markitdown/0.1.5/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`markitdown 0.1.5` omits `onnxruntime` from its direct dependencies. If the application imports it too, a successful import in an older environment can hide a missing declaration. I would check again after a clean installation.

## A question to consider

When moving to `markitdown 0.1.5`, which package in your environment sets the tightest constraint on `onnxruntime`? What version would the resolver pick after the upgrade?
