---
title: "fireworks-ai 1.2.16 · FiretitanServiceClient.create_training_client 增加显式参数 projection_head_dim"
description: "给旧调用做体检，先摸清新版的形参。从 fireworks-ai 1.2.15 升到 1.2.16，projection_head_dim 出现在 FiretitanServiceClient.create_training_client 的显式形参里。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/fireworks-ai/1.2.16/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.15 到 1.2.16 的变化

从 1.2.15 升到 1.2.16 时，先看 `fireworks.training.sdk.client.FiretitanServiceClient.create_training_client` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `projection_head_dim`

## 对照发行文件

对照对象是 `fireworks_ai-1.2.15-py3-none-any.whl` 与 `fireworks_ai-1.2.16-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.15-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanServiceClient.create_training_client"
python inspect_ai_wheel.py "fireworks_ai-1.2.16-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanServiceClient.create_training_client"
```

[PyPI · 1.2.15 · 2026-09-22](https://pypi.org/project/fireworks-ai/1.2.15/#files) · [PyPI · 1.2.16 · 2026-09-25](https://pypi.org/project/fireworks-ai/1.2.16/#files)

## 在项目里做一次回归测试

保留一条在 1.2.15 下通过的 `create_training_client` 调用，原样放到 1.2.16 里跑一遍。再按新签名给 `projection_head_dim` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`fireworks.training.sdk.client.FiretitanServiceClient.create_training_client` 在 1.2.16 新增了 `projection_head_dim`，并给它留了默认值。我的第一条测试会沿用 1.2.15 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.2.16 调用 `create_training_client` 时，省略 `projection_head_dim` 会取什么值？你准备拿哪一项结果和 1.2.15 对照？
