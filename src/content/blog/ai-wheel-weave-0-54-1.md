---
title: "weave 0.54.1 · WeaveOtelTracingProcessor.record_tool_call_id appears in the wheel"
description: "A comparison of weave 0.54.0 and 0.54.1 locates a change at WeaveOtelTracingProcessor.record_tool_call_id. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-11-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-05", "source": "https://pypi.org/project/weave/0.54.1/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 weave 0.54.0 与 0.54.1 的 Python 源文件，本次记录定位到 WeaveOtelTracingProcessor.record_tool_call_id。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.54.0 with 0.54.1

The inspected source contains a definition for `weave.integrations.openai_agents.otel_processor.WeaveOtelTracingProcessor.record_tool_call_id` in 0.54.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `span_id`, `call_id`

Parameters with no declared default include `span_id`, `call_id`.

## Inspect both wheels

The comparison uses `weave-0.54.0-py3-none-any.whl` and `weave-0.54.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weave-0.54.0-py3-none-any.whl" "weave.integrations.openai_agents.otel_processor.WeaveOtelTracingProcessor.record_tool_call_id"
python inspect_ai_wheel.py "weave-0.54.1-py3-none-any.whl" "weave.integrations.openai_agents.otel_processor.WeaveOtelTracingProcessor.record_tool_call_id"
```

[PyPI · 0.54.0 · 2026-10-23](https://pypi.org/project/weave/0.54.0/#files) · [PyPI · 0.54.1 · 2026-11-05](https://pypi.org/project/weave/0.54.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `record_tool_call_id`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-11/)

## Reflections

The 0.54.1 source contains a synchronous definition for `weave.integrations.openai_agents.otel_processor.WeaveOtelTracingProcessor.record_tool_call_id`. The scan found none at that path in 0.54.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.54.0 and 0.54.1, where should it check whether `record_tool_call_id` is available?
