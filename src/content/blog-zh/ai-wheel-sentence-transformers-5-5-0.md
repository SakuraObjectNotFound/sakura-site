---
title: "sentence-transformers 5.5.0 · Transformer.preprocess 增加显式参数 processing_kwargs"
description: "对照 sentence-transformers 的 5.4.1 和 5.5.0 两份 Python 发行文件，Transformer.preprocess 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/sentence-transformers/5.5.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.4.1 到 5.5.0 的变化

从 5.4.1 升到 5.5.0 时，先看 `sentence_transformers.base.modules.transformer.Transformer.preprocess` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `processing_kwargs`

## 对照发行文件

对照对象是 `sentence_transformers-5.4.1-py3-none-any.whl` 与 `sentence_transformers-5.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "sentence_transformers-5.4.1-py3-none-any.whl" "sentence_transformers.base.modules.transformer.Transformer.preprocess"
python inspect_ai_wheel.py "sentence_transformers-5.5.0-py3-none-any.whl" "sentence_transformers.base.modules.transformer.Transformer.preprocess"
```

[PyPI · 5.4.1 · 2026-04-14](https://pypi.org/project/sentence-transformers/5.4.1/#files) · [PyPI · 5.5.0 · 2026-05-12](https://pypi.org/project/sentence-transformers/5.5.0/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`sentence_transformers.base.modules.transformer.Transformer.preprocess` 在 5.5.0 新增了 `processing_kwargs`，并给它留了默认值。我的第一条测试会沿用 5.4.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 5.5.0 调用 `preprocess` 时，省略 `processing_kwargs` 会取什么值？你准备拿哪一项结果和 5.4.1 对照？
