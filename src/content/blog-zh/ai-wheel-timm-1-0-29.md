---
title: "timm 1.0.29 · loader.create_loader 增加显式参数 input_size_choices"
description: "对照 timm 的 1.0.28 和 1.0.29 两份 Python 发行文件，loader.create_loader 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-28", "source": "https://pypi.org/project/timm/1.0.29/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.28 到 1.0.29 的变化

从 1.0.28 升到 1.0.29 时，先看 `timm.data.loader.create_loader` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `input_size_choices`, `batch_size_choices`, `batch_choice_weights`, `batch_choice_seed`, `batch_choice_schedule`, `batch_schedule_epochs`, `batch_schedule_spread`, `batch_schedule_random_mix`, `num_batches`

## 对照发行文件

对照对象是 `timm-1.0.28-py3-none-any.whl` 与 `timm-1.0.29-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "timm-1.0.28-py3-none-any.whl" "timm.data.loader.create_loader"
python inspect_ai_wheel.py "timm-1.0.29-py3-none-any.whl" "timm.data.loader.create_loader"
```

[PyPI · 1.0.28 · 2026-07-11](https://pypi.org/project/timm/1.0.28/#files) · [PyPI · 1.0.29 · 2026-08-28](https://pypi.org/project/timm/1.0.29/#files)

## 在项目里做一次回归测试

保留一条在 1.0.28 下通过的 `create_loader` 调用，原样放到 1.0.29 里跑一遍。再按新签名给 `input_size_choices` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`timm.data.loader.create_loader` 在 1.0.29 新增了 `input_size_choices`，并给它留了默认值。我的第一条测试会沿用 1.0.28 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `timm.data.loader.create_loader` 的参数？从 1.0.28 升到 1.0.29 后，怎样用一次测试查明 `input_size_choices` 是否仍由这一层决定？
