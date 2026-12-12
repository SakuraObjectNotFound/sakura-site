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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "datasets-4.5.0-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_parquet"
python inspect_ai_wheel.py "datasets-4.6.0-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_parquet"
```

[PyPI · 4.5.0 · 2026-01-14](https://pypi.org/project/datasets/4.5.0/#files) · [PyPI · 4.6.0 · 2026-02-25](https://pypi.org/project/datasets/4.6.0/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `filters` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 4.6.0 调用 `from_parquet` 时，省略 `filters` 会取什么值？你准备拿哪一项结果和 4.5.0 对照？
