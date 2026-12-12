---
title: "txtai 9.14.0 · GGMLTensors.loadtensors 增加显式参数 gguf"
description: "对照 txtai 的 9.13.0 和 9.14.0 两份 Python 发行文件，GGMLTensors.loadtensors 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/txtai/9.14.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
---

## 发行包里改了什么

在 `txtai.ann.dense.ggml.GGMLTensors.loadtensors` 的定义位置，可以看到这些差异。

- 新增形参 · `gguf`
- 新增无默认值项 · `gguf`

## 如何复核

对照对象是 `txtai-9.13.0-py3-none-any.whl` 与 `txtai-9.14.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "txtai-9.13.0-py3-none-any.whl" "txtai.ann.dense.ggml.GGMLTensors.loadtensors"
python inspect_ai_wheel.py "txtai-9.14.0-py3-none-any.whl" "txtai.ann.dense.ggml.GGMLTensors.loadtensors"
```

[PyPI · 9.13.0 · 2026-08-27](https://pypi.org/project/txtai/9.13.0/#files) · [PyPI · 9.14.0 · 2026-10-06](https://pypi.org/project/txtai/9.14.0/#files)

## 留给应用的一项回归练习

准备一份含空字段的最小文件，留存输入字节、解析后的字段和值，再做一次写回与重读。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `gguf` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

空字符串、缺失字段和显式空值会在哪一步失去区别？
