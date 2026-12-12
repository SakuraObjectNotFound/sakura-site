---
title: "fireworks-ai 1.2.16 · FiretitanServiceClient.create_training_client 增加显式参数 projection_head_dim"
description: "对照 fireworks-ai 的 1.2.15 和 1.2.16 两份 Python 发行文件，FiretitanServiceClient.create_training_client 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/fireworks-ai/1.2.16/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
---

## 发行包里改了什么

在 `fireworks.training.sdk.client.FiretitanServiceClient.create_training_client` 的定义位置，可以看到这些差异。

- 新增形参 · `projection_head_dim`

## 如何复核

对照对象是 `fireworks_ai-1.2.15-py3-none-any.whl` 与 `fireworks_ai-1.2.16-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.15-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanServiceClient.create_training_client"
python inspect_ai_wheel.py "fireworks_ai-1.2.16-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanServiceClient.create_training_client"
```

[PyPI · 1.2.15 · 2026-09-22](https://pypi.org/project/fireworks-ai/1.2.15/#files) · [PyPI · 1.2.16 · 2026-09-25](https://pypi.org/project/fireworks-ai/1.2.16/#files)

## 留给应用的一项回归练习

固定一小批输入与随机种子，保存批次顺序和首轮输出；复跑时先检查输入顺序再比较结果。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `projection_head_dim` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

两个版本用到了同一批记录时，如何确认遍历顺序也相同？
