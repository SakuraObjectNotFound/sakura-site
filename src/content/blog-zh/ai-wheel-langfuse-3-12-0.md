---
title: "langfuse 3.12.0 · ScoreDataType.visit 增加显式参数 correction"
description: "对照 langfuse 的 3.11.2 和 3.12.0 两份 Python 发行文件，ScoreDataType.visit 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-13", "source": "https://pypi.org/project/langfuse/3.12.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.11.2 到 3.12.0 的变化

从 3.11.2 升到 3.12.0 时，先看 `langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `correction`
- 新增无默认值项 · `correction`

## 对照发行文件

对照对象是 `langfuse-3.11.2-py3-none-any.whl` 与 `langfuse-3.12.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langfuse-3.11.2-py3-none-any.whl" "langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit"
python inspect_ai_wheel.py "langfuse-3.12.0-py3-none-any.whl" "langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit"
```

[PyPI · 3.11.2 · 2025-12-23](https://pypi.org/project/langfuse/3.11.2/#files) · [PyPI · 3.12.0 · 2026-01-13](https://pypi.org/project/langfuse/3.12.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.11.2 上跑通过的 `visit` 调用。把原参数按 3.12.0 的签名绑定一次，查清 `correction` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在 `langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit` 的测试里保留一次省略 `correction` 的调用。3.11.2 的签名没有要求提供它，3.12.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `correction`？如果拿不到这个值，调用 `visit` 的流程应该在哪一步停下来？
