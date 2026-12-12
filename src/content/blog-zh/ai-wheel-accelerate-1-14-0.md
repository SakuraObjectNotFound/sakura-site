---
title: "accelerate 1.14.0 · TensorBoardTracker.log_images 允许省略 step"
description: "对照 accelerate 的 1.13.0 和 1.14.0 两份 Python 发行文件，TensorBoardTracker.log_images 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://pypi.org/project/accelerate/1.14.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.13.0 到 1.14.0 的变化

从 1.13.0 升到 1.14.0 时，先看 `accelerate.tracking.TensorBoardTracker.log_images` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的无默认值项 · `step`

## 对照发行文件

对照对象是 `accelerate-1.13.0-py3-none-any.whl` 与 `accelerate-1.14.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "accelerate-1.13.0-py3-none-any.whl" "accelerate.tracking.TensorBoardTracker.log_images"
python inspect_ai_wheel.py "accelerate-1.14.0-py3-none-any.whl" "accelerate.tracking.TensorBoardTracker.log_images"
```

[PyPI · 1.13.0 · 2026-03-04](https://pypi.org/project/accelerate/1.13.0/#files) · [PyPI · 1.14.0 · 2026-06-11](https://pypi.org/project/accelerate/1.14.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `log_images`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `step` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.14.0 调用 `log_images` 时，省略 `step` 会取什么值？你准备拿哪一项结果和 1.13.0 对照？
