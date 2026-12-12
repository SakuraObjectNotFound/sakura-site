---
title: "datasets 5.0.1 · xPath.is_dir 的新定义"
description: "逐项比对 datasets 5.0.0 与 5.0.1 的 Python 源文件，本次记录定位到 xPath.is_dir。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://pypi.org/project/datasets/5.0.1/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`datasets.utils.file_utils.xPath.is_dir` 的定义出现于 5.0.1，另一份 wheel 中同一路径没有对应定义。

显式形参：`download_config`

## 如何复核

对照对象是 `datasets-5.0.0-py3-none-any.whl` 与 `datasets-5.0.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "datasets-5.0.0-py3-none-any.whl" "datasets.utils.file_utils.xPath.is_dir"
python inspect_ai_wheel.py "datasets-5.0.1-py3-none-any.whl" "datasets.utils.file_utils.xPath.is_dir"
```

[PyPI · 5.0.0 · 2026-06-05](https://pypi.org/project/datasets/5.0.0/#files) · [PyPI · 5.0.1 · 2026-07-28](https://pypi.org/project/datasets/5.0.1/#files)

## 留给应用的一项回归练习

准备一份含空字段的最小文件，留存输入字节、解析后的字段和值，再做一次写回与重读。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会先查应用里谁引用了 `is_dir`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

空字符串、缺失字段和显式空值会在哪一步失去区别？
