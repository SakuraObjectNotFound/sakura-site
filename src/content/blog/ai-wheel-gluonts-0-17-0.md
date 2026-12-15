---
title: "gluonts 0.17.0 · forecast_generator.log_once adds the named parameter level"
description: "Another named slot. Does your call actually need to fill it? forecast_generator.log_once names level explicitly in gluonts 0.17.0. The 0.16.3 signature leaves it off the list."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/gluonts/0.17.0/#files", "publisher": "gluonts · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？forecast_generator.log_once 在 gluonts 0.17.0 明列了 level，0.16.3 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.16.3 with 0.17.0

Compare the signature of `gluonts.model.forecast_generator.log_once` in 0.16.3 and 0.17.0. Start with the arguments your application passes by name.

- New named parameters · `level`

## Inspect both wheels

The comparison uses `gluonts-0.16.3-py3-none-any.whl` and `gluonts-0.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "gluonts-0.16.3-py3-none-any.whl" "gluonts.model.forecast_generator.log_once"
python inspect_ai_wheel.py "gluonts-0.17.0-py3-none-any.whl" "gluonts.model.forecast_generator.log_once"
```

[PyPI · 0.16.3 · 2026-06-29](https://pypi.org/project/gluonts/0.16.3/#files) · [PyPI · 0.17.0 · 2026-07-31](https://pypi.org/project/gluonts/0.17.0/#files)

## A regression check for your project

Take a working 0.16.3 call to `log_once` and repeat it on 0.17.0 with the same arguments. Then pass `level` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.17.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

`gluonts.model.forecast_generator.log_once` gained `level` with a default in 0.17.0. I would first replay the call used in 0.16.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `log_once` use when you omit `level` in 0.17.0? Which observable result would you compare with 0.16.3?
