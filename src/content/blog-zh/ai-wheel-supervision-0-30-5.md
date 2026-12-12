---
title: "supervision 0.30.5 · internal.metadata_values_equal 的新定义"
description: "逐项比对 supervision 0.30.4 与 0.30.5 的 Python 源文件，本次记录定位到 internal.metadata_values_equal。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://pypi.org/project/supervision/0.30.5/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.30.4 到 0.30.5 的变化

在扫描到的源码中，`supervision.detection.utils.internal.metadata_values_equal` 的定义出现于 0.30.5，另一份 wheel 中同一路径没有对应定义。

显式形参：`value_a`, `value_b`

其中没有默认值的形参为 `value_a`, `value_b`。

## 对照发行文件

对照对象是 `supervision-0.30.4-py3-none-any.whl` 与 `supervision-0.30.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "supervision-0.30.4-py3-none-any.whl" "supervision.detection.utils.internal.metadata_values_equal"
python inspect_ai_wheel.py "supervision-0.30.5-py3-none-any.whl" "supervision.detection.utils.internal.metadata_values_equal"
```

[PyPI · 0.30.4 · 2026-09-17](https://pypi.org/project/supervision/0.30.4/#files) · [PyPI · 0.30.5 · 2026-09-22](https://pypi.org/project/supervision/0.30.5/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `metadata_values_equal`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

在 0.30.5 的源码里，`supervision.detection.utils.internal.metadata_values_equal` 是同步定义。0.30.4 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.30.4 和 0.30.5，你会在哪一步检查 `metadata_values_equal` 是否可用？
