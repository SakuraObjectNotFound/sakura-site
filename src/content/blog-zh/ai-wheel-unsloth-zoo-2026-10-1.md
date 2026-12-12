---
title: "unsloth-zoo 2026.10.1 · decision.load_decision_model 增加显式参数 family"
description: "对照 unsloth-zoo 的 2026.9.9 和 2026.10.1 两份 Python 发行文件，decision.load_decision_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/unsloth-zoo/2026.10.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2026.9.9 到 2026.10.1 的变化

从 2026.9.9 升到 2026.10.1 时，先看 `unsloth_zoo.mlx.decision.load_decision_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `family`, `subfolder`, `base_model`, `token`

## 对照发行文件

对照对象是 `unsloth_zoo-2026.9.9-py3-none-any.whl` 与 `unsloth_zoo-2026.10.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.9.9-py3-none-any.whl" "unsloth_zoo.mlx.decision.load_decision_model"
python inspect_ai_wheel.py "unsloth_zoo-2026.10.1-py3-none-any.whl" "unsloth_zoo.mlx.decision.load_decision_model"
```

[PyPI · 2026.9.9 · 2026-10-01](https://pypi.org/project/unsloth-zoo/2026.9.9/#files) · [PyPI · 2026.10.1 · 2026-10-06](https://pypi.org/project/unsloth-zoo/2026.10.1/#files)

## 在项目里做一次回归测试

保留一条在 2026.9.9 下通过的 `load_decision_model` 调用，原样放到 2026.10.1 里跑一遍。再按新签名给 `family` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`unsloth_zoo.mlx.decision.load_decision_model` 在 2026.10.1 新增了 `family`，并给它留了默认值。我的第一条测试会沿用 2026.9.9 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `unsloth_zoo.mlx.decision.load_decision_model` 的参数？从 2026.9.9 升到 2026.10.1 后，怎样用一次测试查明 `family` 是否仍由这一层决定？
