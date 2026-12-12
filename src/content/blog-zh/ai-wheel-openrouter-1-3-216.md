---
title: "openrouter 1.3.216 · BatchImageGenerationImage.serialize_model 的新定义"
description: "逐项比对 openrouter 1.3.215 与 1.3.216 的 Python 源文件，本次记录定位到 BatchImageGenerationImage.serialize_model。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/openrouter/1.3.216/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.3.215 到 1.3.216 的变化

在扫描到的源码中，`openrouter.components.batchimagegenerationimage.BatchImageGenerationImage.serialize_model` 的定义出现于 1.3.216，另一份 wheel 中同一路径没有对应定义。

显式形参：`handler`

其中没有默认值的形参为 `handler`。

## 对照发行文件

对照对象是 `openrouter-1.3.215-py3-none-any.whl` 与 `openrouter-1.3.216-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openrouter-1.3.215-py3-none-any.whl" "openrouter.components.batchimagegenerationimage.BatchImageGenerationImage.serialize_model"
python inspect_ai_wheel.py "openrouter-1.3.216-py3-none-any.whl" "openrouter.components.batchimagegenerationimage.BatchImageGenerationImage.serialize_model"
```

[PyPI · 1.3.215 · 2026-11-30](https://pypi.org/project/openrouter/1.3.215/#files) · [PyPI · 1.3.216 · 2026-11-30](https://pypi.org/project/openrouter/1.3.216/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `serialize_model`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

在 1.3.216 的源码里，`openrouter.components.batchimagegenerationimage.BatchImageGenerationImage.serialize_model` 是同步定义。1.3.215 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.3.215 和 1.3.216，你会在哪一步检查 `serialize_model` 是否可用？
