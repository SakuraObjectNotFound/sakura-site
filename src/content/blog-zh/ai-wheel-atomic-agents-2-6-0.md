---
title: "atomic-agents 2.6.0 · SchemaTransformer.create_model_from_schema 增加显式参数 is_output_schema"
description: "对照 atomic-agents 的 2.5.0 和 2.6.0 两份 Python 发行文件，SchemaTransformer.create_model_from_schema 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-03", "source": "https://pypi.org/project/atomic-agents/2.6.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.5.0 到 2.6.0 的变化

从 2.5.0 升到 2.6.0 时，先看 `atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `is_output_schema`

## 对照发行文件

对照对象是 `atomic_agents-2.5.0-py3-none-any.whl` 与 `atomic_agents-2.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "atomic_agents-2.5.0-py3-none-any.whl" "atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema"
python inspect_ai_wheel.py "atomic_agents-2.6.0-py3-none-any.whl" "atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema"
```

[PyPI · 2.5.0 · 2025-12-23](https://pypi.org/project/atomic-agents/2.5.0/#files) · [PyPI · 2.6.0 · 2026-01-03](https://pypi.org/project/atomic-agents/2.6.0/#files)

## 在项目里做一次回归测试

保留一条在 2.5.0 下通过的 `create_model_from_schema` 调用，原样放到 2.6.0 里跑一遍。再按新签名给 `is_output_schema` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`atomic_agents.connectors.mcp.schema_transformer.SchemaTransformer.create_model_from_schema` 在 2.6.0 新增了 `is_output_schema`，并给它留了默认值。我的第一条测试会沿用 2.5.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.6.0 调用 `create_model_from_schema` 时，省略 `is_output_schema` 会取什么值？你准备拿哪一项结果和 2.5.0 对照？
