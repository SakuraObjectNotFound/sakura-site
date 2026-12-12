---
title: "timm 1.0.25 · adamp.projection 增加显式参数 caution"
description: "对照 timm 的 1.0.24 和 1.0.25 两份 Python 发行文件，adamp.projection 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-23", "source": "https://pypi.org/project/timm/1.0.25/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.24 到 1.0.25 的变化

从 1.0.24 升到 1.0.25 时，先看 `timm.optim.adamp.projection` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `caution`

## 对照发行文件

对照对象是 `timm-1.0.24-py3-none-any.whl` 与 `timm-1.0.25-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "timm-1.0.24-py3-none-any.whl" "timm.optim.adamp.projection"
python inspect_ai_wheel.py "timm-1.0.25-py3-none-any.whl" "timm.optim.adamp.projection"
```

[PyPI · 1.0.24 · 2026-01-07](https://pypi.org/project/timm/1.0.24/#files) · [PyPI · 1.0.25 · 2026-02-23](https://pypi.org/project/timm/1.0.25/#files)

## 在项目里做一次回归测试

保留一条在 1.0.24 下通过的 `projection` 调用，原样放到 1.0.25 里跑一遍。再按新签名给 `caution` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`timm.optim.adamp.projection` 在 1.0.25 新增了 `caution`，并给它留了默认值。我的第一条测试会沿用 1.0.24 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.0.25 调用 `projection` 时，省略 `caution` 会取什么值？你准备拿哪一项结果和 1.0.24 对照？
