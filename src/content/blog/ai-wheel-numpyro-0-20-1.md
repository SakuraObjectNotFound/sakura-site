---
title: "numpyro 0.20.1 · util.progress_bar_factory adds the named parameter progress_rate"
description: "A new name in the signature. Check the small print before filling it in. Compare util.progress_bar_factory in numpyro 0.20.0 and 0.20.1. The newer signature names progress_rate explicitly."
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/numpyro/0.20.1/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。从 numpyro 0.20.0 升到 0.20.1，progress_rate 出现在 util.progress_bar_factory 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.20.0 with 0.20.1

Compare the signature of `numpyro.util.progress_bar_factory` in 0.20.0 and 0.20.1. Start with the arguments your application passes by name.

- New named parameters · `progress_rate`
- New names without a default · `progress_rate`

## Inspect both wheels

The comparison uses `numpyro-0.20.0-py3-none-any.whl` and `numpyro-0.20.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "numpyro-0.20.0-py3-none-any.whl" "numpyro.util.progress_bar_factory"
python inspect_ai_wheel.py "numpyro-0.20.1-py3-none-any.whl" "numpyro.util.progress_bar_factory"
```

[PyPI · 0.20.0 · 2026-01-30](https://pypi.org/project/numpyro/0.20.0/#files) · [PyPI · 0.20.1 · 2026-03-25](https://pypi.org/project/numpyro/0.20.1/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would keep one call to `numpyro.util.progress_bar_factory` that omits `progress_rate`. The 0.20.0 signature did not require it, but 0.20.1 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `progress_rate`? What should happen if it reaches `progress_bar_factory` without that value?
