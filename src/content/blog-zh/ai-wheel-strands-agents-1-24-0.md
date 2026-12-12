---
title: "strands-agents 1.24.0 · Tracer.end_model_invoke_span 移除显式参数 error"
description: "对照 strands-agents 的 1.23.0 和 1.24.0 两份 Python 发行文件，Tracer.end_model_invoke_span 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/strands-agents/1.24.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.23.0 到 1.24.0 的变化

从 1.23.0 升到 1.24.0 时，先看 `strands.telemetry.tracer.Tracer.end_model_invoke_span` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `error`

## 对照发行文件

对照对象是 `strands_agents-1.23.0-py3-none-any.whl` 与 `strands_agents-1.24.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "strands_agents-1.23.0-py3-none-any.whl" "strands.telemetry.tracer.Tracer.end_model_invoke_span"
python inspect_ai_wheel.py "strands_agents-1.24.0-py3-none-any.whl" "strands.telemetry.tracer.Tracer.end_model_invoke_span"
```

[PyPI · 1.23.0 · 2026-01-21](https://pypi.org/project/strands-agents/1.23.0/#files) · [PyPI · 1.24.0 · 2026-01-29](https://pypi.org/project/strands-agents/1.24.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `error`，挑一个具体的值，沿着封装层追到 `end_model_invoke_span`。在 1.23.0 和 1.24.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

升级到 `strands-agents 1.24.0` 时，我会先在配置字典里找 `error`。`strands.telemetry.tracer.Tracer.end_model_invoke_span` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

在 1.24.0 里重放一次 `end_model_invoke_span` 调用，参数 `error` 最终去了哪里？把外层封装也一起查一遍。
