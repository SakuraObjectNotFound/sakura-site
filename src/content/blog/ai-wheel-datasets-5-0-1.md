---
title: "datasets 5.0.1 · xPath.is_dir appears in the wheel"
description: "A comparison of datasets 5.0.0 and 5.0.1 locates a change at xPath.is_dir. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://pypi.org/project/datasets/5.0.1/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 datasets 5.0.0 与 5.0.1 的 Python 源文件，本次记录定位到 xPath.is_dir。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 5.0.0 with 5.0.1

The inspected source contains a definition for `datasets.utils.file_utils.xPath.is_dir` in 5.0.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `download_config`

## Inspect both wheels

The comparison uses `datasets-5.0.0-py3-none-any.whl` and `datasets-5.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "datasets-5.0.0-py3-none-any.whl" "datasets.utils.file_utils.xPath.is_dir"
python inspect_ai_wheel.py "datasets-5.0.1-py3-none-any.whl" "datasets.utils.file_utils.xPath.is_dir"
```

[PyPI · 5.0.0 · 2026-06-05](https://pypi.org/project/datasets/5.0.0/#files) · [PyPI · 5.0.1 · 2026-07-28](https://pypi.org/project/datasets/5.0.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `is_dir`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

The 5.0.1 source contains a synchronous definition for `datasets.utils.file_utils.xPath.is_dir`. The scan found none at that path in 5.0.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 5.0.0 and 5.0.1, where should it check whether `is_dir` is available?
