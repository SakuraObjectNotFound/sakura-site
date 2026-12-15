---
title: "deepeval 4.0.0 · otel.instrument_agentcore 移除显式参数 trace_metric_collection"
description: "deepeval 3.9.9 → 4.0.0，otel.instrument_agentcore 不再显式列出 trace_metric_collection。搜一搜旧关键字，看看谁还拿着昨天的名单。"
pubDate: 2026-05-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://pypi.org/project/deepeval/4.0.0/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.9.9 到 4.0.0 的变化

从 3.9.9 升到 4.0.0 时，先看 `deepeval.integrations.agentcore.otel.instrument_agentcore` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `trace_metric_collection`, `llm_metric_collection`, `agent_metric_collection`, `tool_metric_collection_map`, `confident_prompt`, `is_test_mode`, `agent_metrics`

## 对照发行文件

对照对象是 `deepeval-3.9.9-py3-none-any.whl` 与 `deepeval-4.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "deepeval-3.9.9-py3-none-any.whl" "deepeval.integrations.agentcore.otel.instrument_agentcore"
python inspect_ai_wheel.py "deepeval-4.0.0-py3-none-any.whl" "deepeval.integrations.agentcore.otel.instrument_agentcore"
```

[PyPI · 3.9.9 · 2026-04-28](https://pypi.org/project/deepeval/3.9.9/#files) · [PyPI · 4.0.0 · 2026-05-08](https://pypi.org/project/deepeval/4.0.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `trace_metric_collection`，挑一个具体的值，沿着封装层追到 `instrument_agentcore`。在 3.9.9 和 4.0.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

升级到 `deepeval 4.0.0` 时，我会先在配置字典里找 `trace_metric_collection`。`deepeval.integrations.agentcore.otel.instrument_agentcore` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `deepeval.integrations.agentcore.otel.instrument_agentcore` 的参数？从 3.9.9 升到 4.0.0 后，怎样用一次测试查明 `trace_metric_collection` 是否仍由这一层决定？
