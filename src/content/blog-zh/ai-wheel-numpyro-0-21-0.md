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

```shell
python inspect_ai_wheel.py "numpyro-0.20.1-py3-none-any.whl" "numpyro.infer.calibration.vsbc_diagnostic"
python inspect_ai_wheel.py "numpyro-0.21.0-py3-none-any.whl" "numpyro.infer.calibration.vsbc_diagnostic"
```

[PyPI · 0.20.1 · 2026-03-25](https://pypi.org/project/numpyro/0.20.1/#files) · [PyPI · 0.21.0 · 2026-05-02](https://pypi.org/project/numpyro/0.21.0/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

在 0.21.0 的源码里，`numpyro.infer.calibration.vsbc_diagnostic` 是同步定义。0.20.1 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.20.1 和 0.21.0，你会在哪一步检查 `vsbc_diagnostic` 是否可用？
