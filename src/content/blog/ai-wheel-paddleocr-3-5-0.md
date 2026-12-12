---
title: "paddleocr 3.5.0 · paddleocr.doc2md_convert appears in the wheel"
description: "A comparison of paddleocr 3.4.1 and 3.5.0 locates a change at paddleocr.doc2md_convert. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-04-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-21", "source": "https://pypi.org/project/paddleocr/3.5.0/#files", "publisher": "paddleocr · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "逐项比对 paddleocr 3.4.1 与 3.5.0 的 Python 源文件，本次记录定位到 paddleocr.doc2md_convert。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 3.4.1 with 3.5.0

The inspected source contains a definition for `paddleocr.doc2md_convert` in 3.5.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `source`

Parameters with no declared default include `source`.

## Inspect both wheels

The comparison uses `paddleocr-3.4.1-py3-none-any.whl` and `paddleocr-3.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "paddleocr-3.4.1-py3-none-any.whl" "paddleocr.doc2md_convert"
python inspect_ai_wheel.py "paddleocr-3.5.0-py3-none-any.whl" "paddleocr.doc2md_convert"
```

[PyPI · 3.4.1 · 2026-04-14](https://pypi.org/project/paddleocr/3.4.1/#files) · [PyPI · 3.5.0 · 2026-04-21](https://pypi.org/project/paddleocr/3.5.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `doc2md_convert`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-04/)

## Reflections

The 3.5.0 source contains a synchronous definition for `paddleocr.doc2md_convert`. The scan found none at that path in 3.4.1. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 3.4.1 and 3.5.0, where should it check whether `doc2md_convert` is available?
