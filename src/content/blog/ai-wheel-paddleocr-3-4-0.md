---
title: "paddleocr 3.4.0 · paddlex in the dependency manifest"
description: "In paddleocr, paddlex went from “<3.4.0,>=3.3.0” in 3.3.3 to “<3.5.0,>=3.4.0” in 3.4.0. A direct requirement changed its tune. Ask the lockfile for its side."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/paddleocr/3.4.0/#files", "publisher": "paddleocr · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "paddleocr 3.3.3 → 3.4.0，paddlex 的声明从「<3.4.0,>=3.3.0」变为「<3.5.0,>=3.4.0」。直接依赖改了口风，别忘了问问锁文件。"
updatedDate: 2026-12-12
---

## Comparing 3.3.3 with 3.4.0

Find `paddlex` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.3.3 and 3.4.0. A dependency can also arrive through another package.

| Release | Declaration for paddlex |
|---|---|
| 3.3.3 | `<3.4.0,>=3.3.0` |
| 3.4.0 | `<3.5.0,>=3.4.0` |

## Inspect both wheels

The comparison uses `paddleocr-3.3.3-py3-none-any.whl` and `paddleocr-3.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "paddleocr-3.3.3-py3-none-any.whl"
python inspect_ai_wheel.py "paddleocr-3.4.0-py3-none-any.whl"
```

[PyPI · 3.3.3 · 2026-01-20](https://pypi.org/project/paddleocr/3.3.3/#files) · [PyPI · 3.4.0 · 2026-01-29](https://pypi.org/project/paddleocr/3.4.0/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

Try `paddlex 3.3.0` as a boundary case. It satisfies the specifier in `paddleocr 3.3.3` and falls outside the one in 3.4.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `paddlex` used with `paddleocr 3.4.0` meet both `<3.4.0,>=3.3.0` and `<3.5.0,>=3.4.0`? Which constraint could block a rollback?
