---
title: "comet-ml 3.58.7 · BaseApiClient.update_api_key appears in the wheel"
description: "A comparison of comet-ml 3.58.6 and 3.58.7 locates a change at BaseApiClient.update_api_key. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/comet-ml/3.58.7/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 comet-ml 3.58.6 与 3.58.7 的 Python 源文件，本次记录定位到 BaseApiClient.update_api_key。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 3.58.6 with 3.58.7

The inspected source contains a definition for `comet_ml.connection.connection_api.BaseApiClient.update_api_key` in 3.58.7. The corresponding path in the other wheel has no matching definition.

Named parameters: `api_key`

Parameters with no declared default include `api_key`.

## Inspect both wheels

The comparison uses `comet_ml-3.58.6-py3-none-any.whl` and `comet_ml-3.58.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.6-py3-none-any.whl" "comet_ml.connection.connection_api.BaseApiClient.update_api_key"
python inspect_ai_wheel.py "comet_ml-3.58.7-py3-none-any.whl" "comet_ml.connection.connection_api.BaseApiClient.update_api_key"
```

[PyPI · 3.58.6 · 2026-08-27](https://pypi.org/project/comet-ml/3.58.6/#files) · [PyPI · 3.58.7 · 2026-09-24](https://pypi.org/project/comet-ml/3.58.7/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `update_api_key`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `update_api_key` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 3.58.6 and 3.58.7, where should it check whether `update_api_key` is available?
