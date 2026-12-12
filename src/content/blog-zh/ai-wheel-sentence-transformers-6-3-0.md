---
title: "sentence-transformers 6.3.0 · MultiVectorEncoder.encode_document 增加显式参数 truncate_dim"
description: "对照 sentence-transformers 的 6.2.0 和 6.3.0 两份 Python 发行文件，MultiVectorEncoder.encode_document 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-11", "source": "https://pypi.org/project/sentence-transformers/6.3.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document` 的定义位置，可以看到这些差异。

- 新增形参 · `truncate_dim`

## 如何复核

对照对象是 `sentence_transformers-6.2.0-py3-none-any.whl` 与 `sentence_transformers-6.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "sentence_transformers-6.2.0-py3-none-any.whl" "sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document"
python inspect_ai_wheel.py "sentence_transformers-6.3.0-py3-none-any.whl" "sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document"
```

[PyPI · 6.2.0 · 2026-10-21](https://pypi.org/project/sentence-transformers/6.2.0/#files) · [PyPI · 6.3.0 · 2026-11-11](https://pypi.org/project/sentence-transformers/6.3.0/#files)

## 留给应用的一项回归练习

用两个近义问题查同一份三段文字，保留每个问题返回的条目编号与顺序。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `truncate_dim` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

两个问题命中同一份材料时，哪一项结果仍可能不同？
