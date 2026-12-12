---
title: "google-adk 1.26.0 · BigQueryAgentAnalyticsPlugin.on_model_error_callback 增加显式参数 llm_request"
description: "对照 google-adk 的 1.25.1 和 1.26.0 两份 Python 发行文件，BigQueryAgentAnalyticsPlugin.on_model_error_callback 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/google-adk/1.26.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.25.1 到 1.26.0 的变化

从 1.25.1 升到 1.26.0 时，先看 `google.adk.plugins.bigquery_agent_analytics_plugin.BigQueryAgentAnalyticsPlugin.on_model_error_callback` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `llm_request`
- 新增无默认值项 · `llm_request`

## 对照发行文件

对照对象是 `google_adk-1.25.1-py3-none-any.whl` 与 `google_adk-1.26.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_adk-1.25.1-py3-none-any.whl" "google.adk.plugins.bigquery_agent_analytics_plugin.BigQueryAgentAnalyticsPlugin.on_model_error_callback"
python inspect_ai_wheel.py "google_adk-1.26.0-py3-none-any.whl" "google.adk.plugins.bigquery_agent_analytics_plugin.BigQueryAgentAnalyticsPlugin.on_model_error_callback"
```

[PyPI · 1.25.1 · 2026-02-18](https://pypi.org/project/google-adk/1.25.1/#files) · [PyPI · 1.26.0 · 2026-02-26](https://pypi.org/project/google-adk/1.26.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.25.1 上跑通过的 `on_model_error_callback` 调用。把原参数按 1.26.0 的签名绑定一次，查清 `llm_request` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在 `google.adk.plugins.bigquery_agent_analytics_plugin.BigQueryAgentAnalyticsPlugin.on_model_error_callback` 的测试里保留一次省略 `llm_request` 的调用。1.25.1 的签名没有要求提供它，1.26.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `llm_request`？如果拿不到这个值，调用 `on_model_error_callback` 的流程应该在哪一步停下来？
