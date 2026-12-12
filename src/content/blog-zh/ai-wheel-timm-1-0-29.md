---
title: "timm 1.0.29 · loader.create_loader 增加显式参数 input_size_choices"
description: "对照 timm 的 1.0.28 和 1.0.29 两份 Python 发行文件，loader.create_loader 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-28", "source": "https://pypi.org/project/timm/1.0.29/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `timm.data.loader.create_loader` 的定义位置，可以看到这些差异。

- 新增形参 · `input_size_choices`, `batch_size_choices`, `batch_choice_weights`, `batch_choice_seed`, `batch_choice_schedule`, `batch_schedule_epochs`, `batch_schedule_spread`, `batch_schedule_random_mix`, `num_batches`

## 如何复核

对照对象是 `timm-1.0.28-py3-none-any.whl` 与 `timm-1.0.29-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "timm-1.0.28-py3-none-any.whl" "timm.data.loader.create_loader"
python inspect_ai_wheel.py "timm-1.0.29-py3-none-any.whl" "timm.data.loader.create_loader"
```

[PyPI · 1.0.28 · 2026-07-11](https://pypi.org/project/timm/1.0.28/#files) · [PyPI · 1.0.29 · 2026-08-28](https://pypi.org/project/timm/1.0.29/#files)

## 留给应用的一项回归练习

准备一份含空字段的最小文件，留存输入字节、解析后的字段和值，再做一次写回与重读。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `input_size_choices` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

空字符串、缺失字段和显式空值会在哪一步失去区别？
