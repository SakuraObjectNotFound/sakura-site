---
title: "numpyro 0.20.0 · LeftTruncatedDistribution.cdf appears in the wheel"
description: "An old map might leave this stop off the route. numpyro 0.20.0 defines LeftTruncatedDistribution.cdf. The same path in 0.19.0 has no matching definition."
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/numpyro/0.20.0/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "拿旧版当地图，这一站可能找不到。numpyro 0.19.0 → 0.20.0，新版源码里找到了 LeftTruncatedDistribution.cdf，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 0.19.0 with 0.20.0

The inspected source contains a definition for `numpyro.distributions.truncated.LeftTruncatedDistribution.cdf` in 0.20.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `value`

Parameters with no declared default include `value`.

## Inspect both wheels

The comparison uses `numpyro-0.19.0-py3-none-any.whl` and `numpyro-0.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "numpyro-0.19.0-py3-none-any.whl" "numpyro.distributions.truncated.LeftTruncatedDistribution.cdf"
python inspect_ai_wheel.py "numpyro-0.20.0-py3-none-any.whl" "numpyro.distributions.truncated.LeftTruncatedDistribution.cdf"
```

[PyPI · 0.19.0 · 2025-08-05](https://pypi.org/project/numpyro/0.19.0/#files) · [PyPI · 0.20.0 · 2026-01-30](https://pypi.org/project/numpyro/0.20.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `cdf`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

The 0.20.0 source contains a synchronous definition for `numpyro.distributions.truncated.LeftTruncatedDistribution.cdf`. The scan found none at that path in 0.19.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.19.0 and 0.20.0, where should it check whether `cdf` is available?
