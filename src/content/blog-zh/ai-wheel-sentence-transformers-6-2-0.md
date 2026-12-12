---
title: "sentence-transformers 6.2.0 · CrossEncoder.rank 移除显式参数 apply_softmax"
description: "对照 sentence-transformers 的 6.1.0 和 6.2.0 两份 Python 发行文件，CrossEncoder.rank 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/sentence-transformers/6.2.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 6.1.0 到 6.2.0 的变化

从 6.1.0 升到 6.2.0 时，先看 `sentence_transformers.cross_encoder.model.CrossEncoder.rank` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `apply_softmax`

## 对照发行文件

对照对象是 `sentence_transformers-6.1.0-py3-none-any.whl` 与 `sentence_transformers-6.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "sentence_transformers-6.1.0-py3-none-any.whl" "sentence_transformers.cross_encoder.model.CrossEncoder.rank"
python inspect_ai_wheel.py "sentence_transformers-6.2.0-py3-none-any.whl" "sentence_transformers.cross_encoder.model.CrossEncoder.rank"
```

[PyPI · 6.1.0 · 2026-09-18](https://pypi.org/project/sentence-transformers/6.1.0/#files) · [PyPI · 6.2.0 · 2026-10-21](https://pypi.org/project/sentence-transformers/6.2.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `apply_softmax`，挑一个具体的值，沿着封装层追到 `rank`。在 6.1.0 和 6.2.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `apply_softmax` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 6.2.0 里重放一次 `rank` 调用，参数 `apply_softmax` 最终去了哪里？把外层封装也一起查一遍。
