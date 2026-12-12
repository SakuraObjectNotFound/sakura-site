---
title: "pytorch-lightning 2.6.1 · Fabric.load 增加显式参数 weights_only"
description: "对照 pytorch-lightning 的 2.6.0 和 2.6.1 两份 Python 发行文件，Fabric.load 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/pytorch-lightning/2.6.1/#files", "publisher": "pytorch-lightning · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.6.0 到 2.6.1 的变化

从 2.6.0 升到 2.6.1 时，先看 `lightning_fabric.fabric.Fabric.load` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `weights_only`

## 对照发行文件

对照对象是 `pytorch_lightning-2.6.0-py3-none-any.whl` 与 `pytorch_lightning-2.6.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pytorch_lightning-2.6.0-py3-none-any.whl" "lightning_fabric.fabric.Fabric.load"
python inspect_ai_wheel.py "pytorch_lightning-2.6.1-py3-none-any.whl" "lightning_fabric.fabric.Fabric.load"
```

[PyPI · 2.6.0 · 2025-11-28](https://pypi.org/project/pytorch-lightning/2.6.0/#files) · [PyPI · 2.6.1 · 2026-01-30](https://pypi.org/project/pytorch-lightning/2.6.1/#files)

## 在项目里做一次回归测试

保留一条在 2.6.0 下通过的 `load` 调用，原样放到 2.6.1 里跑一遍。再按新签名给 `weights_only` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`lightning_fabric.fabric.Fabric.load` 在 pytorch-lightning 2.6.1 新增了 `weights_only`，并给它留了默认值。我的第一条测试会沿用 2.6.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

从训练脚本发起恢复时，在哪一层能确认 `weights_only` 最终传给了 `Fabric.load`？如果训练器已经指定了值，底层默认值还会起作用吗？
