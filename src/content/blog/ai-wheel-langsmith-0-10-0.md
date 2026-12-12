---
title: "langsmith 0.10.0 · otel.get_langsmith_run_url_for_span appears in the wheel"
description: "A comparison of langsmith 0.9.8 and 0.10.0 locates a change at otel.get_langsmith_run_url_for_span. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-08", "source": "https://pypi.org/project/langsmith/0.10.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 langsmith 0.9.8 与 0.10.0 的 Python 源文件，本次记录定位到 otel.get_langsmith_run_url_for_span。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.9.8 with 0.10.0

The inspected source contains a definition for `langsmith.integrations.otel.get_langsmith_run_url_for_span` in 0.10.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `span`, `project_id`, `client`

Parameters with no declared default include `span`, `project_id`.

## Inspect both wheels

The comparison uses `langsmith-0.9.8-py3-none-any.whl` and `langsmith-0.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langsmith-0.9.8-py3-none-any.whl" "langsmith.integrations.otel.get_langsmith_run_url_for_span"
python inspect_ai_wheel.py "langsmith-0.10.0-py3-none-any.whl" "langsmith.integrations.otel.get_langsmith_run_url_for_span"
```

[PyPI · 0.9.8 · 2026-07-06](https://pypi.org/project/langsmith/0.9.8/#files) · [PyPI · 0.10.0 · 2026-07-08](https://pypi.org/project/langsmith/0.10.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `get_langsmith_run_url_for_span`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

The 0.10.0 source contains a synchronous definition for `langsmith.integrations.otel.get_langsmith_run_url_for_span`. The scan found none at that path in 0.9.8. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.9.8 and 0.10.0, where should it check whether `get_langsmith_run_url_for_span` is available?
