---
title: "mlflow-skinny 3.10.0 · AbstractStore.link_prompts_to_trace 增加显式参数 trace_id"
description: "对照 mlflow-skinny 的 3.9.0 和 3.10.0 两份 Python 发行文件，AbstractStore.link_prompts_to_trace 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-20", "source": "https://pypi.org/project/mlflow-skinny/3.10.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.9.0 到 3.10.0 的变化

从 3.9.0 升到 3.10.0 时，先看 `mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `trace_id`, `prompt_versions`
- 旧版单有的形参 · `_trace_id`, `_prompt_versions`
- 新增无默认值项 · `trace_id`, `prompt_versions`
- 旧版单有的无默认值项 · `_trace_id`, `_prompt_versions`

## 对照发行文件

对照对象是 `mlflow_skinny-3.9.0-py3-none-any.whl` 与 `mlflow_skinny-3.10.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.9.0-py3-none-any.whl" "mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace"
python inspect_ai_wheel.py "mlflow_skinny-3.10.0-py3-none-any.whl" "mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace"
```

[PyPI · 3.9.0 · 2026-01-29](https://pypi.org/project/mlflow-skinny/3.9.0/#files) · [PyPI · 3.10.0 · 2026-02-20](https://pypi.org/project/mlflow-skinny/3.10.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.9.0 上跑通过的 `link_prompts_to_trace` 调用。把原参数按 3.10.0 的签名绑定一次，查清 `trace_id` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace` 在 3.10.0 要求提供 `trace_id`，而 3.9.0 里的 `_trace_id` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace` 的参数？从 3.9.0 升到 3.10.0 后，怎样用一次测试查明 `trace_id` 是否仍由这一层决定？
