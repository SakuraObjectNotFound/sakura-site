---
title: "accelerate 1.16.0 · estimate.estimate_training_usage 移除显式参数 msamp_config"
description: "对照 accelerate 的 1.15.0 和 1.16.0 两份 Python 发行文件，estimate.estimate_training_usage 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-16", "source": "https://pypi.org/project/accelerate/1.16.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `accelerate.commands.estimate.estimate_training_usage` 的定义位置，可以看到这些差异。

- 旧版单有的形参 · `msamp_config`

## 如何复核

对照对象是 `accelerate-1.15.0-py3-none-any.whl` 与 `accelerate-1.16.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "accelerate-1.15.0-py3-none-any.whl" "accelerate.commands.estimate.estimate_training_usage"
python inspect_ai_wheel.py "accelerate-1.16.0-py3-none-any.whl" "accelerate.commands.estimate.estimate_training_usage"
```

[PyPI · 1.15.0 · 2026-09-09](https://pypi.org/project/accelerate/1.15.0/#files) · [PyPI · 1.16.0 · 2026-11-16](https://pypi.org/project/accelerate/1.16.0/#files)

## 留给应用的一项回归练习

固定一小批输入与随机种子，保存批次顺序和首轮输出；复跑时先检查输入顺序再比较结果。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `msamp_config` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

两个版本用到了同一批记录时，如何确认遍历顺序也相同？
