---
title: "timm 1.0.31 · vision_transformer.checkpoint_filter_fn 增加显式参数 align_corners"
description: "对照 timm 的 1.0.30 和 1.0.31 两份 Python 发行文件，vision_transformer.checkpoint_filter_fn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-03", "source": "https://pypi.org/project/timm/1.0.31/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `timm.models.vision_transformer.checkpoint_filter_fn` 的定义位置，可以看到这些差异。

- 新增形参 · `align_corners`

## 如何复核

对照对象是 `timm-1.0.30-py3-none-any.whl` 与 `timm-1.0.31-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "timm-1.0.30-py3-none-any.whl" "timm.models.vision_transformer.checkpoint_filter_fn"
python inspect_ai_wheel.py "timm-1.0.31-py3-none-any.whl" "timm.models.vision_transformer.checkpoint_filter_fn"
```

[PyPI · 1.0.30 · 2026-09-22](https://pypi.org/project/timm/1.0.30/#files) · [PyPI · 1.0.31 · 2026-11-03](https://pypi.org/project/timm/1.0.31/#files)

## 留给应用的一项回归练习

用两张尺寸不同、各有一个带颜色标记的图做对照，把尺寸、顺序与返回坐标连在同一条记录里。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `align_corners` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

若结果的行列顺序发生变化，哪个标记能最快暴露它？
