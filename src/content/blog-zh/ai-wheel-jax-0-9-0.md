---
title: "jax 0.9.0 · collect_profile.main 增加显式参数 known_args"
description: "对照 jax 的 0.8.2 和 0.9.0 两份 Python 发行文件，collect_profile.main 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-20", "source": "https://pypi.org/project/jax/0.9.0/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `jax.collect_profile.main` 的定义位置，可以看到这些差异。

- 新增形参 · `known_args`, `unknown_flags`
- 旧版单有的形参 · `args`
- 新增无默认值项 · `known_args`, `unknown_flags`
- 旧版单有的无默认值项 · `args`

## 如何复核

对照对象是 `jax-0.8.2-py3-none-any.whl` 与 `jax-0.9.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "jax-0.8.2-py3-none-any.whl" "jax.collect_profile.main"
python inspect_ai_wheel.py "jax-0.9.0-py3-none-any.whl" "jax.collect_profile.main"
```

[PyPI · 0.8.2 · 2025-12-18](https://pypi.org/project/jax/0.8.2/#files) · [PyPI · 0.9.0 · 2026-01-20](https://pypi.org/project/jax/0.9.0/#files)

## 留给应用的一项回归练习

准备一份含空字段的最小文件，留存输入字节、解析后的字段和值，再做一次写回与重读。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在记录里单列 `known_args` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

空字符串、缺失字段和显式空值会在哪一步失去区别？
