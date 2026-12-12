---
title: "deepeval 4.0.0 · otel.instrument_agentcore 移除显式参数 trace_metric_collection"
description: "对照 deepeval 的 3.9.9 和 4.0.0 两份 Python 发行文件，otel.instrument_agentcore 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "deepeval-3.9.9-py3-none-any.whl" "deepeval.integrations.agentcore.otel.instrument_agentcore"
python inspect_ai_wheel.py "deepeval-4.0.0-py3-none-any.whl" "deepeval.integrations.agentcore.otel.instrument_agentcore"
```

[PyPI · 3.9.9 · 2026-04-28](https://pypi.org/project/deepeval/3.9.9/#files) · [PyPI · 4.0.0 · 2026-05-08](https://pypi.org/project/deepeval/4.0.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `trace_metric_collection`，挑一个具体的值，沿着封装层追到 `instrument_agentcore`。在 3.9.9 和 4.0.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `trace_metric_collection` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 4.0.0 里重放一次 `instrument_agentcore` 调用，参数 `trace_metric_collection` 最终去了哪里？把外层封装也一起查一遍。
