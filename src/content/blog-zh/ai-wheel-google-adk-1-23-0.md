---
title: "google-adk 1.23.0 · TraceManager.push_span 增加显式参数 span_name"
description: "对照 google-adk 的 1.22.1 和 1.23.0 两份 Python 发行文件，TraceManager.push_span 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-22", "source": "https://pypi.org/project/google-adk/1.23.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.22.1 到 1.23.0 的变化

从 1.22.1 升到 1.23.0 时，先看 `google.adk.plugins.bigquery_agent_analytics_plugin.TraceManager.push_span` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `span_name`
- 旧版单有的形参 · `span_id`

## 对照发行文件

对照对象是 `google_adk-1.22.1-py3-none-any.whl` 与 `google_adk-1.23.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_adk-1.22.1-py3-none-any.whl" "google.adk.plugins.bigquery_agent_analytics_plugin.TraceManager.push_span"
python inspect_ai_wheel.py "google_adk-1.23.0-py3-none-any.whl" "google.adk.plugins.bigquery_agent_analytics_plugin.TraceManager.push_span"
```

[PyPI · 1.22.1 · 2026-01-12](https://pypi.org/project/google-adk/1.22.1/#files) · [PyPI · 1.23.0 · 2026-01-22](https://pypi.org/project/google-adk/1.23.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `span_id`，挑一个具体的值，沿着封装层追到 `push_span`。在 1.22.1 和 1.23.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

升级到 `google-adk 1.23.0` 时，我会先在配置字典里找 `span_id`。`google.adk.plugins.bigquery_agent_analytics_plugin.TraceManager.push_span` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `google.adk.plugins.bigquery_agent_analytics_plugin.TraceManager.push_span` 的参数？从 1.22.1 升到 1.23.0 后，怎样用一次测试查明 `span_id` 是否仍由这一层决定？
