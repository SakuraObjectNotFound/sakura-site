---
title: "fastembed 0.9.0 · TextEmbedding.add_custom_model 增加显式参数 output_name"
description: "对照 fastembed 的 0.8.1 和 0.9.0 两份 Python 发行文件，TextEmbedding.add_custom_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-07", "source": "https://pypi.org/project/fastembed/0.9.0/#files", "publisher": "fastembed · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
---

## 发行包里改了什么

在 `fastembed.text.text_embedding.TextEmbedding.add_custom_model` 的定义位置，可以看到这些差异。

- 新增形参 · `output_name`

## 如何复核

对照对象是 `fastembed-0.8.1-py3-none-any.whl` 与 `fastembed-0.9.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "fastembed-0.8.1-py3-none-any.whl" "fastembed.text.text_embedding.TextEmbedding.add_custom_model"
python inspect_ai_wheel.py "fastembed-0.9.0-py3-none-any.whl" "fastembed.text.text_embedding.TextEmbedding.add_custom_model"
```

[PyPI · 0.8.1 · 2026-09-22](https://pypi.org/project/fastembed/0.8.1/#files) · [PyPI · 0.9.0 · 2026-10-07](https://pypi.org/project/fastembed/0.9.0/#files)

## 留给应用的一项回归练习

用两个近义问题查同一份三段文字，保留每个问题返回的条目编号与顺序。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `output_name` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

两个问题命中同一份材料时，哪一项结果仍可能不同？
