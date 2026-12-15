---
title: "paddleocr 3.7.0 · paddlex in the dependency manifest"
description: "Check the shopping list before the installer starts swapping ingredients. In paddleocr, paddlex went from “<3.7.0,>=3.6.0” in 3.6.0 to “<3.8.0,>=3.7.0” in 3.7.0."
pubDate: 2026-06-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://pypi.org/project/paddleocr/3.7.0/#files", "publisher": "paddleocr · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "升级前对一遍采购单，免得安装时现场换菜。paddleocr 3.6.0 → 3.7.0，paddlex 的声明从「<3.7.0,>=3.6.0」变为「<3.8.0,>=3.7.0」。"
updatedDate: 2026-12-12
---

## Comparing 3.6.0 with 3.7.0

Find `paddlex` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.6.0 and 3.7.0. A dependency can also arrive through another package.

| Release | Declaration for paddlex |
|---|---|
| 3.6.0 | `<3.7.0,>=3.6.0` |
| 3.7.0 | `<3.8.0,>=3.7.0` |

## Inspect both wheels

The comparison uses `paddleocr-3.6.0-py3-none-any.whl` and `paddleocr-3.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "paddleocr-3.6.0-py3-none-any.whl"
python inspect_ai_wheel.py "paddleocr-3.7.0-py3-none-any.whl"
```

[PyPI · 3.6.0 · 2026-05-28](https://pypi.org/project/paddleocr/3.6.0/#files) · [PyPI · 3.7.0 · 2026-06-11](https://pypi.org/project/paddleocr/3.7.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

Try `paddlex 3.6.0` as a boundary case. It satisfies the specifier in `paddleocr 3.6.0` and falls outside the one in 3.7.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `paddlex` used with `paddleocr 3.7.0` meet both `<3.7.0,>=3.6.0` and `<3.8.0,>=3.7.0`? Which constraint could block a rollback?
