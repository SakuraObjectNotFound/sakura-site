---
title: "google-adk 1.26.0 · BigQueryAgentAnalyticsPlugin.on_model_error_callback adds the named parameter llm_request"
description: "Comparing the 1.25.1 and 1.26.0 Python distributions reveals a change to BigQueryAgentAnalyticsPlugin.on_model_error_callback. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/google-adk/1.26.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 1.25.1 和 1.26.0 两份 Python 发行文件，BigQueryAgentAnalyticsPlugin.on_model_error_callback 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.25.1 with 1.26.0

Compare the signature of `google.adk.plugins.bigquery_agent_analytics_plugin.BigQueryAgentAnalyticsPlugin.on_model_error_callback` in 1.25.1 and 1.26.0. Start with the arguments your application passes by name.

- New named parameters · `llm_request`
- New names without a default · `llm_request`

## Inspect both wheels

The comparison uses `google_adk-1.25.1-py3-none-any.whl` and `google_adk-1.26.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_adk-1.25.1-py3-none-any.whl" "google.adk.plugins.bigquery_agent_analytics_plugin.BigQueryAgentAnalyticsPlugin.on_model_error_callback"
python inspect_ai_wheel.py "google_adk-1.26.0-py3-none-any.whl" "google.adk.plugins.bigquery_agent_analytics_plugin.BigQueryAgentAnalyticsPlugin.on_model_error_callback"
```

[PyPI · 1.25.1 · 2026-02-18](https://pypi.org/project/google-adk/1.25.1/#files) · [PyPI · 1.26.0 · 2026-02-26](https://pypi.org/project/google-adk/1.26.0/#files)

## A regression check for your project

Find a call to `on_model_error_callback` in your tests that worked with 1.25.1. Bind its arguments against the 1.26.0 signature. Record where `llm_request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would keep one call to `google.adk.plugins.bigquery_agent_analytics_plugin.BigQueryAgentAnalyticsPlugin.on_model_error_callback` that omits `llm_request`. The 1.25.1 signature did not require it, but 1.26.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `llm_request`? What should happen if it reaches `on_model_error_callback` without that value?
