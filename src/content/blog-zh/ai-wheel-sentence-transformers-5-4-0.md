---
title: "sentence-transformers 5.4.0 · misc.fullname 增加显式参数 obj"
description: "对照 sentence-transformers 的 5.3.0 和 5.4.0 两份 Python 发行文件，misc.fullname 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-09", "source": "https://pypi.org/project/sentence-transformers/5.4.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.3.0 到 5.4.0 的变化

从 5.3.0 升到 5.4.0 时，先看 `sentence_transformers.util.misc.fullname` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `obj`
- 旧版单有的形参 · `o`
- 新增无默认值项 · `obj`
- 旧版单有的无默认值项 · `o`

## 对照发行文件

对照对象是 `sentence_transformers-5.3.0-py3-none-any.whl` 与 `sentence_transformers-5.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "sentence_transformers-5.3.0-py3-none-any.whl" "sentence_transformers.util.misc.fullname"
python inspect_ai_wheel.py "sentence_transformers-5.4.0-py3-none-any.whl" "sentence_transformers.util.misc.fullname"
```

[PyPI · 5.3.0 · 2026-03-12](https://pypi.org/project/sentence-transformers/5.3.0/#files) · [PyPI · 5.4.0 · 2026-04-09](https://pypi.org/project/sentence-transformers/5.4.0/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `obj` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `obj`？如果拿不到这个值，调用 `fullname` 的流程应该在哪一步停下来？
