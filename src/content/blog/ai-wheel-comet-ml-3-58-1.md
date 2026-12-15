---
title: "comet-ml 3.58.1 · console.get_std_logger adds the named parameter strip_inplace_updates"
description: "Give that old call a checkup against the new parameter list. Compare console.get_std_logger in comet-ml 3.58.0 and 3.58.1. The newer signature names strip_inplace_updates explicitly."
pubDate: 2026-06-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-08", "source": "https://pypi.org/project/comet-ml/3.58.1/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "给旧调用做体检，先摸清新版的形参。从 comet-ml 3.58.0 升到 3.58.1，strip_inplace_updates 出现在 console.get_std_logger 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 3.58.0 with 3.58.1

Compare the signature of `comet_ml.console.get_std_logger` in 3.58.0 and 3.58.1. Start with the arguments your application passes by name.

- New named parameters · `strip_inplace_updates`, `inplace_update_min_interval`

## Inspect both wheels

The comparison uses `comet_ml-3.58.0-py3-none-any.whl` and `comet_ml-3.58.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.0-py3-none-any.whl" "comet_ml.console.get_std_logger"
python inspect_ai_wheel.py "comet_ml-3.58.1-py3-none-any.whl" "comet_ml.console.get_std_logger"
```

[PyPI · 3.58.0 · 2026-05-22](https://pypi.org/project/comet-ml/3.58.0/#files) · [PyPI · 3.58.1 · 2026-06-08](https://pypi.org/project/comet-ml/3.58.1/#files)

## A regression check for your project

Take a working 3.58.0 call to `get_std_logger` and repeat it on 3.58.1 with the same arguments. Then pass `strip_inplace_updates` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.58.1.

[This month in AI](/ai/month/2026-06/)

## Reflections

`comet_ml.console.get_std_logger` gained `strip_inplace_updates` with a default in 3.58.1. I would first replay the call used in 3.58.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `comet_ml.console.get_std_logger`? What test would tell you whether it still controls `strip_inplace_updates` after the move from 3.58.0 to 3.58.1?
