---
title: "datasets 4.6.0 · Dataset.from_parquet 增加显式参数 filters"
description: "对照 datasets 的 4.5.0 和 4.6.0 两份 Python 发行文件，Dataset.from_parquet 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-25", "source": "https://pypi.org/project/datasets/4.6.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.5.0 到 4.6.0 的变化

从 4.5.0 升到 4.6.0 时，先看 `datasets.arrow_dataset.Dataset.from_parquet` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `filters`, `fragment_scan_options`, `on_bad_files`

## 对照发行文件

对照对象是 `datasets-4.5.0-py3-none-any.whl` 与 `datasets-4.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "datasets-4.5.0-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_parquet"
python inspect_ai_wheel.py "datasets-4.6.0-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_parquet"
```

[PyPI · 4.5.0 · 2026-01-14](https://pypi.org/project/datasets/4.5.0/#files) · [PyPI · 4.6.0 · 2026-02-25](https://pypi.org/project/datasets/4.6.0/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`datasets.arrow_dataset.Dataset.from_parquet` 在 4.6.0 新增了 `filters`，并给它留了默认值。我的第一条测试会沿用 4.5.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `datasets.arrow_dataset.Dataset.from_parquet` 的参数？从 4.5.0 升到 4.6.0 后，怎样用一次测试查明 `filters` 是否仍由这一层决定？
