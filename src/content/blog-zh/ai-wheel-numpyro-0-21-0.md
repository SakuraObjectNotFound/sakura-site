---
title: "numpyro 0.21.0 · calibration.vsbc_diagnostic 的新定义"
description: "逐项比对 numpyro 0.20.1 与 0.21.0 的 Python 源文件，本次记录定位到 calibration.vsbc_diagnostic。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-02", "source": "https://pypi.org/project/numpyro/0.21.0/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.20.1 到 0.21.0 的变化

在扫描到的源码中，`numpyro.infer.calibration.vsbc_diagnostic` 的定义出现于 0.21.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`rng_key`, `model`, `guide`, `optim`, `loss`, `observed_sites`, `simulated_data_to_args`, `num_simulations`, `num_svi_steps`, `num_samples`, `chain_method`

其中没有默认值的形参为 `rng_key`, `model`, `guide`, `optim`, `loss`。

## 对照发行文件

对照对象是 `numpyro-0.20.1-py3-none-any.whl` 与 `numpyro-0.21.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "numpyro-0.20.1-py3-none-any.whl" "numpyro.infer.calibration.vsbc_diagnostic"
python inspect_ai_wheel.py "numpyro-0.21.0-py3-none-any.whl" "numpyro.infer.calibration.vsbc_diagnostic"
```

[PyPI · 0.20.1 · 2026-03-25](https://pypi.org/project/numpyro/0.20.1/#files) · [PyPI · 0.21.0 · 2026-05-02](https://pypi.org/project/numpyro/0.21.0/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会先查应用里谁引用了 `vsbc_diagnostic`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 0.20.1 和 0.21.0，你会在哪一步检查 `vsbc_diagnostic` 是否可用？
