---
title: "unsloth-zoo 2026.7.7 · utils.iterate_training_batches 增加显式参数 require_replayable"
description: "对照 unsloth-zoo 的 2026.7.6 和 2026.7.7 两份 Python 发行文件，utils.iterate_training_batches 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.7.6-py3-none-any.whl" "unsloth_zoo.mlx.utils.iterate_training_batches"
python inspect_ai_wheel.py "unsloth_zoo-2026.7.7-py3-none-any.whl" "unsloth_zoo.mlx.utils.iterate_training_batches"
```

[PyPI · 2026.7.6 · 2026-07-23](https://pypi.org/project/unsloth-zoo/2026.7.6/#files) · [PyPI · 2026.7.7 · 2026-07-29](https://pypi.org/project/unsloth-zoo/2026.7.7/#files)

## 在项目里做一次回归测试

保留一条在 2026.7.6 下通过的 `iterate_training_batches` 调用，原样放到 2026.7.7 里跑一遍。再按新签名给 `require_replayable` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `require_replayable` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2026.7.7 调用 `iterate_training_batches` 时，省略 `require_replayable` 会取什么值？你准备拿哪一项结果和 2026.7.6 对照？
