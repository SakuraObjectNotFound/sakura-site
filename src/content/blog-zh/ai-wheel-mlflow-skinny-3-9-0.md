---
title: "mlflow-skinny 3.9.0 · GatewayStoreMixin.attach_model_to_endpoint 增加显式参数 model_config"
description: "对照 mlflow-skinny 的 3.8.1 和 3.9.0 两份 Python 发行文件，GatewayStoreMixin.attach_model_to_endpoint 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/mlflow-skinny/3.9.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.8.1 到 3.9.0 的变化

从 3.8.1 升到 3.9.0 时，先看 `mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `model_config`
- 旧版单有的形参 · `model_definition_id`, `weight`
- 新增无默认值项 · `model_config`
- 旧版单有的无默认值项 · `model_definition_id`

## 对照发行文件

对照对象是 `mlflow_skinny-3.8.1-py3-none-any.whl` 与 `mlflow_skinny-3.9.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.8.1-py3-none-any.whl" "mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint"
python inspect_ai_wheel.py "mlflow_skinny-3.9.0-py3-none-any.whl" "mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint"
```

[PyPI · 3.8.1 · 2025-12-26](https://pypi.org/project/mlflow-skinny/3.8.1/#files) · [PyPI · 3.9.0 · 2026-01-29](https://pypi.org/project/mlflow-skinny/3.9.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.8.1 上跑通过的 `attach_model_to_endpoint` 调用。把原参数按 3.9.0 的签名绑定一次，查清 `model_config` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint` 在 3.9.0 要求提供 `model_config`，而 3.8.1 里的 `model_definition_id` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint` 的参数？从 3.8.1 升到 3.9.0 后，怎样用一次测试查明 `model_config` 是否仍由这一层决定？
