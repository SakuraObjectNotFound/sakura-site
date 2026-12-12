---
title: "numpyro 0.21.0 · calibration.vsbc_diagnostic appears in the wheel"
description: "A comparison of numpyro 0.20.1 and 0.21.0 locates a change at calibration.vsbc_diagnostic. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-02", "source": "https://pypi.org/project/numpyro/0.21.0/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 numpyro 0.20.1 与 0.21.0 的 Python 源文件，本次记录定位到 calibration.vsbc_diagnostic。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `numpyro.infer.calibration.vsbc_diagnostic` in 0.21.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `rng_key`, `model`, `guide`, `optim`, `loss`, `observed_sites`, `simulated_data_to_args`, `num_simulations`, `num_svi_steps`, `num_samples`, `chain_method`

Parameters with no declared default include `rng_key`, `model`, `guide`, `optim`, `loss`.

## How to check the evidence

The comparison uses `numpyro-0.20.1-py3-none-any.whl` and `numpyro-0.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "numpyro-0.20.1-py3-none-any.whl" "numpyro.infer.calibration.vsbc_diagnostic"
python inspect_ai_wheel.py "numpyro-0.21.0-py3-none-any.whl" "numpyro.infer.calibration.vsbc_diagnostic"
```

[PyPI · 0.20.1 · 2026-03-25](https://pypi.org/project/numpyro/0.20.1/#files) · [PyPI · 0.21.0 · 2026-05-02](https://pypi.org/project/numpyro/0.21.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `vsbc_diagnostic` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to calibration.vsbc_diagnostic before release?
