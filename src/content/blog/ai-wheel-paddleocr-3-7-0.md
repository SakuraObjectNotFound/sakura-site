---
title: "paddleocr 3.7.0 · paddlex in the dependency manifest"
description: "Compare the paddleocr manifests for 3.6.0 and 3.7.0 to see how paddlex affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-06-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://pypi.org/project/paddleocr/3.7.0/#files", "publisher": "paddleocr · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 paddleocr 3.6.0 与 3.7.0 的发行元数据，检查 paddlex 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "paddleocr-3.6.0-py3-none-any.whl"
python inspect_ai_wheel.py "paddleocr-3.7.0-py3-none-any.whl"
```

[PyPI · 3.6.0 · 2026-05-28](https://pypi.org/project/paddleocr/3.6.0/#files) · [PyPI · 3.7.0 · 2026-06-11](https://pypi.org/project/paddleocr/3.7.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would place the project lock entry for paddlex beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `paddlex`? What version would the resolver pick after the upgrade?
