---
title: "txtai 9.10.0 · LiteRT.loadmodel 的新定义"
description: "逐项比对 txtai 9.9.0 与 9.10.0 的 Python 源文件，本次记录定位到 LiteRT.loadmodel。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-04", "source": "https://pypi.org/project/txtai/9.10.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 9.9.0 到 9.10.0 的变化

在扫描到的源码中，`txtai.vectors.dense.litert.LiteRT.loadmodel` 的定义出现于 9.10.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`path`

其中没有默认值的形参为 `path`。

## 对照发行文件

对照对象是 `txtai-9.9.0-py3-none-any.whl` 与 `txtai-9.10.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "txtai-9.9.0-py3-none-any.whl" "txtai.vectors.dense.litert.LiteRT.loadmodel"
python inspect_ai_wheel.py "txtai-9.10.0-py3-none-any.whl" "txtai.vectors.dense.litert.LiteRT.loadmodel"
```

[PyPI · 9.9.0 · 2026-05-12](https://pypi.org/project/txtai/9.9.0/#files) · [PyPI · 9.10.0 · 2026-06-04](https://pypi.org/project/txtai/9.10.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `loadmodel`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

在 9.10.0 的源码里，`txtai.vectors.dense.litert.LiteRT.loadmodel` 是同步定义。9.9.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 9.9.0 和 9.10.0，你会在哪一步检查 `loadmodel` 是否可用？
