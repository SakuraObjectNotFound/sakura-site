---
title: "unsloth-zoo 2026.7.7 · utils.iterate_training_batches 增加显式参数 require_replayable"
description: "如果你手写过参数白名单，现在适合翻出来看看。utils.iterate_training_batches 在 unsloth-zoo 2026.7.7 明列了 require_replayable，2026.7.6 的签名没列这一项。"
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/unsloth-zoo/2026.7.7/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2026.7.6 到 2026.7.7 的变化

从 2026.7.6 升到 2026.7.7 时，先看 `unsloth_zoo.mlx.utils.iterate_training_batches` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `require_replayable`, `response_mask_fn`, `repeat`, `distributed_pad_mode`, `expected_rows_per_pass`, `length_window_batches`, `prefetch_batches`, `prefetch_skip_batches`, `prefetch_control`

## 对照发行文件

对照对象是 `unsloth_zoo-2026.7.6-py3-none-any.whl` 与 `unsloth_zoo-2026.7.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.7.6-py3-none-any.whl" "unsloth_zoo.mlx.utils.iterate_training_batches"
python inspect_ai_wheel.py "unsloth_zoo-2026.7.7-py3-none-any.whl" "unsloth_zoo.mlx.utils.iterate_training_batches"
```

[PyPI · 2026.7.6 · 2026-07-23](https://pypi.org/project/unsloth-zoo/2026.7.6/#files) · [PyPI · 2026.7.7 · 2026-07-29](https://pypi.org/project/unsloth-zoo/2026.7.7/#files)

## 在项目里做一次回归测试

保留一条在 2026.7.6 下通过的 `iterate_training_batches` 调用，原样放到 2026.7.7 里跑一遍。再按新签名给 `require_replayable` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`unsloth_zoo.mlx.utils.iterate_training_batches` 在 2026.7.7 新增了 `require_replayable`，并给它留了默认值。我的第一条测试会沿用 2026.7.6 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `unsloth_zoo.mlx.utils.iterate_training_batches` 的参数？从 2026.7.6 升到 2026.7.7 后，怎样用一次测试查明 `require_replayable` 是否仍由这一层决定？
