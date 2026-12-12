---
title: "datasets 4.7.0 · Dataset.from_list 增加显式参数 on_mixed_types"
description: "对照 datasets 的 4.6.1 和 4.7.0 两份 Python 发行文件，Dataset.from_list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-09", "source": "https://pypi.org/project/datasets/4.7.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.6.1 到 4.7.0 的变化

从 4.6.1 升到 4.7.0 时，先看 `datasets.arrow_dataset.Dataset.from_list` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `on_mixed_types`

## 对照发行文件

对照对象是 `datasets-4.6.1-py3-none-any.whl` 与 `datasets-4.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "datasets-4.6.1-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_list"
python inspect_ai_wheel.py "datasets-4.7.0-py3-none-any.whl" "datasets.arrow_dataset.Dataset.from_list"
```

[PyPI · 4.6.1 · 2026-02-27](https://pypi.org/project/datasets/4.6.1/#files) · [PyPI · 4.7.0 · 2026-03-09](https://pypi.org/project/datasets/4.7.0/#files)

## 在项目里做一次回归测试

保留一条在 4.6.1 下通过的 `from_list` 调用，原样放到 4.7.0 里跑一遍。再按新签名给 `on_mixed_types` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`datasets.arrow_dataset.Dataset.from_list` 在 4.7.0 新增了 `on_mixed_types`，并给它留了默认值。我的第一条测试会沿用 4.6.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 4.7.0 调用 `from_list` 时，省略 `on_mixed_types` 会取什么值？你准备拿哪一项结果和 4.6.1 对照？
