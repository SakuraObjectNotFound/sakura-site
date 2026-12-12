---
title: "paddleocr 3.4.0 · paddlex in the dependency manifest"
description: "Compare the paddleocr manifests for 3.3.3 and 3.4.0 to see how paddlex affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/paddleocr/3.4.0/#files", "publisher": "paddleocr · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 paddleocr 3.3.3 与 3.4.0 的发行元数据，检查 paddlex 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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
