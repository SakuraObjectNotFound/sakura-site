---
title: "timm 1.0.31 · vision_transformer.checkpoint_filter_fn 增加显式参数 align_corners"
description: "对照 timm 的 1.0.30 和 1.0.31 两份 Python 发行文件，vision_transformer.checkpoint_filter_fn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-03", "source": "https://pypi.org/project/timm/1.0.31/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.30 到 1.0.31 的变化

从 1.0.30 升到 1.0.31 时，先看 `timm.models.vision_transformer.checkpoint_filter_fn` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `align_corners`

## 对照发行文件

对照对象是 `timm-1.0.30-py3-none-any.whl` 与 `timm-1.0.31-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "timm-1.0.30-py3-none-any.whl" "timm.models.vision_transformer.checkpoint_filter_fn"
python inspect_ai_wheel.py "timm-1.0.31-py3-none-any.whl" "timm.models.vision_transformer.checkpoint_filter_fn"
```

[PyPI · 1.0.30 · 2026-09-22](https://pypi.org/project/timm/1.0.30/#files) · [PyPI · 1.0.31 · 2026-11-03](https://pypi.org/project/timm/1.0.31/#files)

## 在项目里做一次回归测试

保留一条在 1.0.30 下通过的 `checkpoint_filter_fn` 调用，原样放到 1.0.31 里跑一遍。再按新签名给 `align_corners` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`timm.models.vision_transformer.checkpoint_filter_fn` 在 1.0.31 新增了 `align_corners`，并给它留了默认值。我的第一条测试会沿用 1.0.30 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.0.31 调用 `checkpoint_filter_fn` 时，省略 `align_corners` 会取什么值？你准备拿哪一项结果和 1.0.30 对照？
