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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openai_agents-0.24.0-py3-none-any.whl" "agents.run_internal.turn_preparation.get_model_settings"
python inspect_ai_wheel.py "openai_agents-0.25.0-py3-none-any.whl" "agents.run_internal.turn_preparation.get_model_settings"
```

[PyPI · 0.24.0 · 2026-10-15](https://pypi.org/project/openai-agents/0.24.0/#files) · [PyPI · 0.25.0 · 2026-11-18](https://pypi.org/project/openai-agents/0.25.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.24.0 上跑通过的 `get_model_settings` 调用。把原参数按 0.25.0 的签名绑定一次，查清 `model` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `model` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `model`？如果拿不到这个值，调用 `get_model_settings` 的流程应该在哪一步停下来？
