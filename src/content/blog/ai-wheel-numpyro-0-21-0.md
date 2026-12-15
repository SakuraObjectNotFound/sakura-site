---
title: "numpyro 0.21.0 · calibration.vsbc_diagnostic appears in the wheel"
description: "A new face. Read its introduction in the source. numpyro 0.21.0 defines calibration.vsbc_diagnostic. The same path in 0.20.1 has no matching definition."
pubDate: 2026-05-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-02", "source": "https://pypi.org/project/numpyro/0.21.0/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "多了一位新面孔，先看看它在源码里怎么自我介绍。numpyro 0.20.1 → 0.21.0，新版源码里找到了 calibration.vsbc_diagnostic，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 0.20.1 with 0.21.0

The inspected source contains a definition for `numpyro.infer.calibration.vsbc_diagnostic` in 0.21.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `rng_key`, `model`, `guide`, `optim`, `loss`, `observed_sites`, `simulated_data_to_args`, `num_simulations`, `num_svi_steps`, `num_samples`, `chain_method`

Parameters with no declared default include `rng_key`, `model`, `guide`, `optim`, `loss`.

## Inspect both wheels

The comparison uses `numpyro-0.20.1-py3-none-any.whl` and `numpyro-0.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "numpyro-0.20.1-py3-none-any.whl" "numpyro.infer.calibration.vsbc_diagnostic"
python inspect_ai_wheel.py "numpyro-0.21.0-py3-none-any.whl" "numpyro.infer.calibration.vsbc_diagnostic"
```

[PyPI · 0.20.1 · 2026-03-25](https://pypi.org/project/numpyro/0.20.1/#files) · [PyPI · 0.21.0 · 2026-05-02](https://pypi.org/project/numpyro/0.21.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

The 0.21.0 source contains a synchronous definition for `numpyro.infer.calibration.vsbc_diagnostic`. The scan found none at that path in 0.20.1. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.20.1 and 0.21.0, where should it check whether `vsbc_diagnostic` is available?
