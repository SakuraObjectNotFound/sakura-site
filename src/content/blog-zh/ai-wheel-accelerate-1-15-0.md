---
title: "accelerate 1.15.0 · fsdp_utils.load_fsdp_model 增加显式参数 use_dcp"
description: "对照 accelerate 的 1.14.0 和 1.15.0 两份 Python 发行文件，fsdp_utils.load_fsdp_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-09", "source": "https://pypi.org/project/accelerate/1.15.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.14.0 到 1.15.0 的变化

从 1.14.0 升到 1.15.0 时，先看 `accelerate.utils.fsdp_utils.load_fsdp_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `use_dcp`

## 对照发行文件

对照对象是 `accelerate-1.14.0-py3-none-any.whl` 与 `accelerate-1.15.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "accelerate-1.14.0-py3-none-any.whl" "accelerate.utils.fsdp_utils.load_fsdp_model"
python inspect_ai_wheel.py "accelerate-1.15.0-py3-none-any.whl" "accelerate.utils.fsdp_utils.load_fsdp_model"
```

[PyPI · 1.14.0 · 2026-06-11](https://pypi.org/project/accelerate/1.14.0/#files) · [PyPI · 1.15.0 · 2026-09-09](https://pypi.org/project/accelerate/1.15.0/#files)

## 在项目里做一次回归测试

保留一条在 1.14.0 下通过的 `load_fsdp_model` 调用，原样放到 1.15.0 里跑一遍。再按新签名给 `use_dcp` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`accelerate.utils.fsdp_utils.load_fsdp_model` 在 1.15.0 新增了 `use_dcp`，并给它留了默认值。我的第一条测试会沿用 1.14.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.15.0 调用 `load_fsdp_model` 时，省略 `use_dcp` 会取什么值？你准备拿哪一项结果和 1.14.0 对照？
