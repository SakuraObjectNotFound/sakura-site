---
title: "txtai 9.10.0 · LiteRT.loadmodel appears in the wheel"
description: "A comparison of txtai 9.9.0 and 9.10.0 locates a change at LiteRT.loadmodel. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-04", "source": "https://pypi.org/project/txtai/9.10.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 txtai 9.9.0 与 9.10.0 的 Python 源文件，本次记录定位到 LiteRT.loadmodel。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 9.9.0 with 9.10.0

The inspected source contains a definition for `txtai.vectors.dense.litert.LiteRT.loadmodel` in 9.10.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `path`

Parameters with no declared default include `path`.

## Inspect both wheels

The comparison uses `txtai-9.9.0-py3-none-any.whl` and `txtai-9.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "txtai-9.9.0-py3-none-any.whl" "txtai.vectors.dense.litert.LiteRT.loadmodel"
python inspect_ai_wheel.py "txtai-9.10.0-py3-none-any.whl" "txtai.vectors.dense.litert.LiteRT.loadmodel"
```

[PyPI · 9.9.0 · 2026-05-12](https://pypi.org/project/txtai/9.9.0/#files) · [PyPI · 9.10.0 · 2026-06-04](https://pypi.org/project/txtai/9.10.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `loadmodel`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

The 9.10.0 source contains a synchronous definition for `txtai.vectors.dense.litert.LiteRT.loadmodel`. The scan found none at that path in 9.9.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 9.9.0 and 9.10.0, where should it check whether `loadmodel` is available?
