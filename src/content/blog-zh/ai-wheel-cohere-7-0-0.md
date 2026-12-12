---
title: "cohere 7.0.0 · jsonable_encoder.encode_path_param 的新定义"
description: "逐项比对 cohere 6.1.0 与 7.0.0 的 Python 源文件，本次记录定位到 jsonable_encoder.encode_path_param。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://pypi.org/project/cohere/7.0.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 6.1.0 到 7.0.0 的变化

在扫描到的源码中，`cohere.core.jsonable_encoder.encode_path_param` 的定义出现于 7.0.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`obj`

其中没有默认值的形参为 `obj`。

## 对照发行文件

对照对象是 `cohere-6.1.0-py3-none-any.whl` 与 `cohere-7.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "cohere-6.1.0-py3-none-any.whl" "cohere.core.jsonable_encoder.encode_path_param"
python inspect_ai_wheel.py "cohere-7.0.0-py3-none-any.whl" "cohere.core.jsonable_encoder.encode_path_param"
```

[PyPI · 6.1.0 · 2026-04-10](https://pypi.org/project/cohere/6.1.0/#files) · [PyPI · 7.0.0 · 2026-05-22](https://pypi.org/project/cohere/7.0.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `encode_path_param`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

在 7.0.0 的源码里，`cohere.core.jsonable_encoder.encode_path_param` 是同步定义。6.1.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 6.1.0 和 7.0.0，你会在哪一步检查 `encode_path_param` 是否可用？
