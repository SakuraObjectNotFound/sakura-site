---
title: "accelerate 1.14.0 · TensorBoardTracker.log_images 允许省略 step"
description: "对照 accelerate 的 1.13.0 和 1.14.0 两份 Python 发行文件，TensorBoardTracker.log_images 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://pypi.org/project/accelerate/1.14.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `accelerate.tracking.TensorBoardTracker.log_images` 的定义位置，可以看到这些差异。

- 旧版单有的无默认值项 · `step`

## 如何复核

对照对象是 `accelerate-1.13.0-py3-none-any.whl` 与 `accelerate-1.14.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "accelerate-1.13.0-py3-none-any.whl" "accelerate.tracking.TensorBoardTracker.log_images"
python inspect_ai_wheel.py "accelerate-1.14.0-py3-none-any.whl" "accelerate.tracking.TensorBoardTracker.log_images"
```

[PyPI · 1.13.0 · 2026-03-04](https://pypi.org/project/accelerate/1.13.0/#files) · [PyPI · 1.14.0 · 2026-06-11](https://pypi.org/project/accelerate/1.14.0/#files)

## 留给应用的一项回归练习

用两张尺寸不同、各有一个带颜色标记的图做对照，把尺寸、顺序与返回坐标连在同一条记录里。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `step` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

若结果的行列顺序发生变化，哪个标记能最快暴露它？
