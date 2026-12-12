---
title: "numpyro 0.20.0 · LeftTruncatedDistribution.cdf appears in the wheel"
description: "A comparison of numpyro 0.19.0 and 0.20.0 locates a change at LeftTruncatedDistribution.cdf. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/numpyro/0.20.0/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 numpyro 0.19.0 与 0.20.0 的 Python 源文件，本次记录定位到 LeftTruncatedDistribution.cdf。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.19.0 with 0.20.0

The inspected source contains a definition for `numpyro.distributions.truncated.LeftTruncatedDistribution.cdf` in 0.20.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `value`

Parameters with no declared default include `value`.

## Inspect both wheels

The comparison uses `numpyro-0.19.0-py3-none-any.whl` and `numpyro-0.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "numpyro-0.19.0-py3-none-any.whl" "numpyro.distributions.truncated.LeftTruncatedDistribution.cdf"
python inspect_ai_wheel.py "numpyro-0.20.0-py3-none-any.whl" "numpyro.distributions.truncated.LeftTruncatedDistribution.cdf"
```

[PyPI · 0.19.0 · 2025-08-05](https://pypi.org/project/numpyro/0.19.0/#files) · [PyPI · 0.20.0 · 2026-01-30](https://pypi.org/project/numpyro/0.20.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `cdf`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would look up references to `cdf` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 0.19.0 and 0.20.0, where should it check whether `cdf` is available?
