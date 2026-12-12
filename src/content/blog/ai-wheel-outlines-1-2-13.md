---
title: "outlines 1.2.13 · dottxt.from_dottxt adds the named parameter model"
description: "Comparing the 1.2.12 and 1.2.13 Python distributions reveals a change to dottxt.from_dottxt. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-04", "source": "https://pypi.org/project/outlines/1.2.13/#files", "publisher": "outlines · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 outlines 的 1.2.12 和 1.2.13 两份 Python 发行文件，dottxt.from_dottxt 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.2.12 with 1.2.13

Compare the signature of `outlines.models.dottxt.from_dottxt` in 1.2.12 and 1.2.13. Start with the arguments your application passes by name.

- New named parameters · `model`
- Names found only in the earlier definition · `model_name`, `model_revision`

## Inspect both wheels

The comparison uses `outlines-1.2.12-py3-none-any.whl` and `outlines-1.2.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "outlines-1.2.12-py3-none-any.whl" "outlines.models.dottxt.from_dottxt"
python inspect_ai_wheel.py "outlines-1.2.13-py3-none-any.whl" "outlines.models.dottxt.from_dottxt"
```

[PyPI · 1.2.12 · 2026-03-03](https://pypi.org/project/outlines/1.2.12/#files) · [PyPI · 1.2.13 · 2026-05-04](https://pypi.org/project/outlines/1.2.13/#files)

## A regression check for your project

Search your call sites for `model_name`. Trace one value through the wrapper down to `from_dottxt`. Test the call with the same input on 1.2.12 and 1.2.13, and check where each version consumes that value.

[This month in AI](/ai/month/2026-05/)

## Reflections

For `outlines 1.2.13`, I would search configuration dictionaries for `model_name`. The signature of `outlines.models.dottxt.from_dottxt` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `outlines.models.dottxt.from_dottxt`? What test would tell you whether it still controls `model_name` after the move from 1.2.12 to 1.2.13?
