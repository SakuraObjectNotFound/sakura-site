---
title: "flax 0.12.7 · graphlib.merge 增加显式参数 graphdef_or_graphstate"
description: "对照 flax 的 0.12.6 和 0.12.7 两份 Python 发行文件，graphlib.merge 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-22", "source": "https://pypi.org/project/flax/0.12.7/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `flax.nnx.graphlib.merge` 的定义位置，可以看到这些差异。

- 新增形参 · `graphdef_or_graphstate`, `recreate_variables`
- 旧版单有的形参 · `graphdef`, `state`
- 新增无默认值项 · `graphdef_or_graphstate`
- 旧版单有的无默认值项 · `graphdef`, `state`

## 如何复核

对照对象是 `flax-0.12.6-py3-none-any.whl` 与 `flax-0.12.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "flax-0.12.6-py3-none-any.whl" "flax.nnx.graphlib.merge"
python inspect_ai_wheel.py "flax-0.12.7-py3-none-any.whl" "flax.nnx.graphlib.merge"
```

[PyPI · 0.12.6 · 2026-03-20](https://pypi.org/project/flax/0.12.6/#files) · [PyPI · 0.12.7 · 2026-04-22](https://pypi.org/project/flax/0.12.7/#files)

## 留给应用的一项回归练习

准备一个本地演示任务，分别保留输入、一次中间交付和完成状态；重新运行时比较三个检查点。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `graphdef_or_graphstate` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果任务只完成前半段，哪个检查点足以确定可从哪里恢复？
