---
title: "cohere 5.21.0 · logging.create_logger 的新定义"
description: "逐项比对 cohere 5.20.7 与 5.21.0 的 Python 源文件，本次记录定位到 logging.create_logger。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-03-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-26", "source": "https://pypi.org/project/cohere/5.21.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.20.7 到 5.21.0 的变化

在扫描到的源码中，`cohere.core.logging.create_logger` 的定义出现于 5.21.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`config`

## 对照发行文件

对照对象是 `cohere-5.20.7-py3-none-any.whl` 与 `cohere-5.21.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "cohere-5.20.7-py3-none-any.whl" "cohere.core.logging.create_logger"
python inspect_ai_wheel.py "cohere-5.21.0-py3-none-any.whl" "cohere.core.logging.create_logger"
```

[PyPI · 5.20.7 · 2026-02-25](https://pypi.org/project/cohere/5.20.7/#files) · [PyPI · 5.21.0 · 2026-03-26](https://pypi.org/project/cohere/5.21.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `create_logger`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

在 5.21.0 的源码里，`cohere.core.logging.create_logger` 是同步定义。5.20.7 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 5.20.7 和 5.21.0，你会在哪一步检查 `create_logger` 是否可用？
