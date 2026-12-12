---
title: "sentence-transformers 6.3.0 · MultiVectorEncoder.encode_document 增加显式参数 truncate_dim"
description: "对照 sentence-transformers 的 6.2.0 和 6.3.0 两份 Python 发行文件，MultiVectorEncoder.encode_document 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-11", "source": "https://pypi.org/project/sentence-transformers/6.3.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 6.2.0 到 6.3.0 的变化

从 6.2.0 升到 6.3.0 时，先看 `sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `truncate_dim`

## 对照发行文件

对照对象是 `sentence_transformers-6.2.0-py3-none-any.whl` 与 `sentence_transformers-6.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "sentence_transformers-6.2.0-py3-none-any.whl" "sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document"
python inspect_ai_wheel.py "sentence_transformers-6.3.0-py3-none-any.whl" "sentence_transformers.multi_vector_encoder.model.MultiVectorEncoder.encode_document"
```

[PyPI · 6.2.0 · 2026-10-21](https://pypi.org/project/sentence-transformers/6.2.0/#files) · [PyPI · 6.3.0 · 2026-11-11](https://pypi.org/project/sentence-transformers/6.3.0/#files)

## 在项目里做一次回归测试

保留一条在 6.2.0 下通过的 `encode_document` 调用，原样放到 6.3.0 里跑一遍。再按新签名给 `truncate_dim` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `truncate_dim` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 6.3.0 调用 `encode_document` 时，省略 `truncate_dim` 会取什么值？你准备拿哪一项结果和 6.2.0 对照？
