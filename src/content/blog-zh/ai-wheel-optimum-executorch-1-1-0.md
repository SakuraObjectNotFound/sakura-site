---
title: "optimum-executorch 1.1.0 · quantization.quantize_model_ 增加显式参数 qparams_algorithm"
description: "如果你手写过参数白名单，现在适合翻出来看看。quantization.quantize_model_ 在 optimum-executorch 1.1.0 明列了 qparams_algorithm，0.1.0 的签名没列这一项。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/optimum-executorch/1.1.0/#files", "publisher": "optimum-executorch · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.0 到 1.1.0 的变化

从 0.1.0 升到 1.1.0 时，先看 `optimum.exporters.executorch.quantization.quantize_model_` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `qparams_algorithm`

## 对照发行文件

对照对象是 `optimum_executorch-0.1.0-py3-none-any.whl` 与 `optimum_executorch-1.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "optimum_executorch-0.1.0-py3-none-any.whl" "optimum.exporters.executorch.quantization.quantize_model_"
python inspect_ai_wheel.py "optimum_executorch-1.1.0-py3-none-any.whl" "optimum.exporters.executorch.quantization.quantize_model_"
```

[PyPI · 0.1.0 · 2025-11-05](https://pypi.org/project/optimum-executorch/0.1.0/#files) · [PyPI · 1.1.0 · 2026-02-10](https://pypi.org/project/optimum-executorch/1.1.0/#files)

## 在项目里做一次回归测试

保留一条在 0.1.0 下通过的 `quantize_model_` 调用，原样放到 1.1.0 里跑一遍。再按新签名给 `qparams_algorithm` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`optimum.exporters.executorch.quantization.quantize_model_` 在 1.1.0 新增了 `qparams_algorithm`，并给它留了默认值。我的第一条测试会沿用 0.1.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.1.0 调用 `quantize_model_` 时，省略 `qparams_algorithm` 会取什么值？你准备拿哪一项结果和 0.1.0 对照？
