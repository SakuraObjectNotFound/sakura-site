---
title: "openai-agents 0.25.0 · turn_preparation.get_model_settings 增加显式参数 model"
description: "对照 openai-agents 的 0.24.0 和 0.25.0 两份 Python 发行文件，turn_preparation.get_model_settings 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-18", "source": "https://pypi.org/project/openai-agents/0.25.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.24.0 到 0.25.0 的变化

从 0.24.0 升到 0.25.0 时，先看 `agents.run_internal.turn_preparation.get_model_settings` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `model`, `prepared_overrides`, `prompt`, `has_tools`
- 新增无默认值项 · `model`

## 对照发行文件

对照对象是 `openai_agents-0.24.0-py3-none-any.whl` 与 `openai_agents-0.25.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai_agents-0.24.0-py3-none-any.whl" "agents.run_internal.turn_preparation.get_model_settings"
python inspect_ai_wheel.py "openai_agents-0.25.0-py3-none-any.whl" "agents.run_internal.turn_preparation.get_model_settings"
```

[PyPI · 0.24.0 · 2026-10-15](https://pypi.org/project/openai-agents/0.24.0/#files) · [PyPI · 0.25.0 · 2026-11-18](https://pypi.org/project/openai-agents/0.25.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.24.0 上跑通过的 `get_model_settings` 调用。把原参数按 0.25.0 的签名绑定一次，查清 `model` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在 `agents.run_internal.turn_preparation.get_model_settings` 的测试里保留一次省略 `model` 的调用。0.24.0 的签名没有要求提供它，0.25.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

项目中哪一层组装了传给 `agents.run_internal.turn_preparation.get_model_settings` 的参数？从 0.24.0 升到 0.25.0 后，怎样用一次测试查明 `model` 是否仍由这一层决定？
