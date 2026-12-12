---
title: "strands-agents 1.38.0 · Model.count_tokens 的新定义"
description: "逐项比对 strands-agents 1.37.0 与 1.38.0 的 Python 源文件，本次记录定位到 Model.count_tokens。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/strands-agents/1.38.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.37.0 到 1.38.0 的变化

在扫描到的源码中，`strands.models.model.Model.count_tokens` 的定义出现于 1.38.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`messages`, `tool_specs`, `system_prompt`, `system_prompt_content`

其中没有默认值的形参为 `messages`。

## 对照发行文件

对照对象是 `strands_agents-1.37.0-py3-none-any.whl` 与 `strands_agents-1.38.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "strands_agents-1.37.0-py3-none-any.whl" "strands.models.model.Model.count_tokens"
python inspect_ai_wheel.py "strands_agents-1.38.0-py3-none-any.whl" "strands.models.model.Model.count_tokens"
```

[PyPI · 1.37.0 · 2026-04-22](https://pypi.org/project/strands-agents/1.37.0/#files) · [PyPI · 1.38.0 · 2026-04-30](https://pypi.org/project/strands-agents/1.38.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `count_tokens`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

在 1.38.0 的源码里，`strands.models.model.Model.count_tokens` 是异步定义。1.37.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.37.0 和 1.38.0，你会在哪一步检查 `count_tokens` 是否可用？
