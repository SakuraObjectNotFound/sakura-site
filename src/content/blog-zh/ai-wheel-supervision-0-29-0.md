---
title: "supervision 0.29.0 · ConfusionMatrix.evaluate_detection_batch 增加显式参数 metric_target"
description: "对照 supervision 的 0.28.0 和 0.29.0 两份 Python 发行文件，ConfusionMatrix.evaluate_detection_batch 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/supervision/0.29.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.28.0 到 0.29.0 的变化

从 0.28.0 升到 0.29.0 时，先看 `supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `metric_target`

## 对照发行文件

对照对象是 `supervision-0.28.0-py3-none-any.whl` 与 `supervision-0.29.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "supervision-0.28.0-py3-none-any.whl" "supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch"
python inspect_ai_wheel.py "supervision-0.29.0-py3-none-any.whl" "supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch"
```

[PyPI · 0.28.0 · 2026-04-30](https://pypi.org/project/supervision/0.28.0/#files) · [PyPI · 0.29.0 · 2026-06-15](https://pypi.org/project/supervision/0.29.0/#files)

## 在项目里做一次回归测试

保留一条在 0.28.0 下通过的 `evaluate_detection_batch` 调用，原样放到 0.29.0 里跑一遍。再按新签名给 `metric_target` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`supervision.metrics.detection.ConfusionMatrix.evaluate_detection_batch` 在 0.29.0 新增了 `metric_target`，并给它留了默认值。我的第一条测试会沿用 0.28.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.29.0 调用 `evaluate_detection_batch` 时，省略 `metric_target` 会取什么值？你准备拿哪一项结果和 0.28.0 对照？
