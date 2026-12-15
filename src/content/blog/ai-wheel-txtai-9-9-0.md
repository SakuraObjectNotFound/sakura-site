---
title: "txtai 9.9.0 · HFModel.load appears in the wheel"
description: "Which parameters did the new definition bring along? txtai 9.9.0 defines HFModel.load. The same path in 9.8.0 has no matching definition."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/txtai/9.9.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "多出来的定义带了哪些形参来报到？txtai 9.8.0 → 9.9.0，新版源码里找到了 HFModel.load，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 9.8.0 with 9.9.0

The inspected source contains a definition for `txtai.pipeline.hfmodel.HFModel.load` in 9.9.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `path`, `task`

Parameters with no declared default include `path`, `task`.

## Inspect both wheels

The comparison uses `txtai-9.8.0-py3-none-any.whl` and `txtai-9.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "txtai-9.8.0-py3-none-any.whl" "txtai.pipeline.hfmodel.HFModel.load"
python inspect_ai_wheel.py "txtai-9.9.0-py3-none-any.whl" "txtai.pipeline.hfmodel.HFModel.load"
```

[PyPI · 9.8.0 · 2026-04-29](https://pypi.org/project/txtai/9.8.0/#files) · [PyPI · 9.9.0 · 2026-05-12](https://pypi.org/project/txtai/9.9.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `load`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 9.9.0 source contains a synchronous definition for `txtai.pipeline.hfmodel.HFModel.load`. The scan found none at that path in 9.8.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 9.8.0 and 9.9.0, where should it check whether `load` is available?
