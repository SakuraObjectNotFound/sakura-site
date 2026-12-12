---
title: "trl 1.14.0 · utils.selective_log_softmax 增加显式参数 temperature"
description: "对照 trl 的 1.13.0 和 1.14.0 两份 Python 发行文件，utils.selective_log_softmax 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/trl/1.14.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.13.0 到 1.14.0 的变化

从 1.13.0 升到 1.14.0 时，先看 `trl.trainer.utils.selective_log_softmax` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `temperature`, `row_mask`

## 对照发行文件

对照对象是 `trl-1.13.0-py3-none-any.whl` 与 `trl-1.14.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trl-1.13.0-py3-none-any.whl" "trl.trainer.utils.selective_log_softmax"
python inspect_ai_wheel.py "trl-1.14.0-py3-none-any.whl" "trl.trainer.utils.selective_log_softmax"
```

[PyPI · 1.13.0 · 2026-09-10](https://pypi.org/project/trl/1.13.0/#files) · [PyPI · 1.14.0 · 2026-09-25](https://pypi.org/project/trl/1.14.0/#files)

## 在项目里做一次回归测试

保留一条在 1.13.0 下通过的 `selective_log_softmax` 调用，原样放到 1.14.0 里跑一遍。再按新签名给 `temperature` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`trl.trainer.utils.selective_log_softmax` 在 1.14.0 新增了 `temperature`，并给它留了默认值。我的第一条测试会沿用 1.13.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `trl.trainer.utils.selective_log_softmax` 的参数？从 1.13.0 升到 1.14.0 后，怎样用一次测试查明 `temperature` 是否仍由这一层决定？
