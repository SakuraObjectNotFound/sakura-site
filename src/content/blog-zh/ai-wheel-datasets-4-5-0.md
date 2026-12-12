---
title: "datasets 4.5.0 · lance.resolve_dataset_uris 的新定义"
description: "逐项比对 datasets 4.4.2 与 4.5.0 的 Python 源文件，本次记录定位到 lance.resolve_dataset_uris。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/datasets/4.5.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.4.2 到 4.5.0 的变化

在扫描到的源码中，`datasets.packaged_modules.lance.lance.resolve_dataset_uris` 的定义出现于 4.5.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`files`

其中没有默认值的形参为 `files`。

## 对照发行文件

对照对象是 `datasets-4.4.2-py3-none-any.whl` 与 `datasets-4.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "datasets-4.4.2-py3-none-any.whl" "datasets.packaged_modules.lance.lance.resolve_dataset_uris"
python inspect_ai_wheel.py "datasets-4.5.0-py3-none-any.whl" "datasets.packaged_modules.lance.lance.resolve_dataset_uris"
```

[PyPI · 4.4.2 · 2025-12-19](https://pypi.org/project/datasets/4.4.2/#files) · [PyPI · 4.5.0 · 2026-01-14](https://pypi.org/project/datasets/4.5.0/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

在 4.5.0 的源码里，`datasets.packaged_modules.lance.lance.resolve_dataset_uris` 是同步定义。4.4.2 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 4.4.2 和 4.5.0，你会在哪一步检查 `resolve_dataset_uris` 是否可用？
