---
title: "sentence-transformers 5.5.0 · Transformer.preprocess 增加显式参数 processing_kwargs"
description: "对照 sentence-transformers 的 5.4.1 和 5.5.0 两份 Python 发行文件，Transformer.preprocess 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/sentence-transformers/5.5.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `sentence_transformers.base.modules.transformer.Transformer.preprocess` 的定义位置，可以看到这些差异。

- 新增形参 · `processing_kwargs`

## 如何复核

对照对象是 `sentence_transformers-5.4.1-py3-none-any.whl` 与 `sentence_transformers-5.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "sentence_transformers-5.4.1-py3-none-any.whl" "sentence_transformers.base.modules.transformer.Transformer.preprocess"
python inspect_ai_wheel.py "sentence_transformers-5.5.0-py3-none-any.whl" "sentence_transformers.base.modules.transformer.Transformer.preprocess"
```

[PyPI · 5.4.1 · 2026-04-14](https://pypi.org/project/sentence-transformers/5.4.1/#files) · [PyPI · 5.5.0 · 2026-05-12](https://pypi.org/project/sentence-transformers/5.5.0/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `processing_kwargs` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

要把 Transformer.preprocess 的这次变化放进发布验收，你会选哪份现有环境记录或最小输入作对照？
