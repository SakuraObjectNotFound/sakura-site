---
title: "fastembed 0.8.1 · LastTokenNormalizedEmbedding.load_onnx_model 的新定义"
description: "逐项比对 fastembed 0.8.0 与 0.8.1 的 Python 源文件，本次记录定位到 LastTokenNormalizedEmbedding.load_onnx_model。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://pypi.org/project/fastembed/0.8.1/#files", "publisher": "fastembed · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`fastembed.text.last_token_normalized_embedding.LastTokenNormalizedEmbedding.load_onnx_model` 的定义出现于 0.8.1，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 如何复核

对照对象是 `fastembed-0.8.0-py3-none-any.whl` 与 `fastembed-0.8.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "fastembed-0.8.0-py3-none-any.whl" "fastembed.text.last_token_normalized_embedding.LastTokenNormalizedEmbedding.load_onnx_model"
python inspect_ai_wheel.py "fastembed-0.8.1-py3-none-any.whl" "fastembed.text.last_token_normalized_embedding.LastTokenNormalizedEmbedding.load_onnx_model"
```

[PyPI · 0.8.0 · 2026-03-23](https://pypi.org/project/fastembed/0.8.0/#files) · [PyPI · 0.8.1 · 2026-09-22](https://pypi.org/project/fastembed/0.8.1/#files)

## 留给应用的一项回归练习

用两个近义问题查同一份三段文字，保留每个问题返回的条目编号与顺序。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会先查应用里谁引用了 `load_onnx_model`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

两个问题命中同一份材料时，哪一项结果仍可能不同？
