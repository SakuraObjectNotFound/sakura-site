---
title: "deepeval 4.1.5 · api.capture_login_event appears in the wheel"
description: "A comparison of deepeval 4.1.4 and 4.1.5 locates a change at api.capture_login_event. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/deepeval/4.1.5/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 deepeval 4.1.4 与 4.1.5 的 Python 源文件，本次记录定位到 api.capture_login_event。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 4.1.4 with 4.1.5

The inspected source contains a definition for `deepeval.telemetry.api.capture_login_event` in 4.1.5. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `deepeval-4.1.4-py3-none-any.whl` and `deepeval-4.1.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "deepeval-4.1.4-py3-none-any.whl" "deepeval.telemetry.api.capture_login_event"
python inspect_ai_wheel.py "deepeval-4.1.5-py3-none-any.whl" "deepeval.telemetry.api.capture_login_event"
```

[PyPI · 4.1.4 · 2026-07-27](https://pypi.org/project/deepeval/4.1.4/#files) · [PyPI · 4.1.5 · 2026-07-31](https://pypi.org/project/deepeval/4.1.5/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `capture_login_event`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

The 4.1.5 source contains a synchronous definition for `deepeval.telemetry.api.capture_login_event`. The scan found none at that path in 4.1.4. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 4.1.4 and 4.1.5, where should it check whether `capture_login_event` is available?
