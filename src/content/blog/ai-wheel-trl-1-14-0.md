---
title: "trl 1.14.0 · utils.selective_log_softmax adds the named parameter temperature"
description: "A new face on the parameter list. Can your wrapper pass it through? trl 1.14.0 adds temperature to the named parameters of utils.selective_log_softmax compared with 1.13.0."
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/trl/1.14.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。trl 1.13.0 → 1.14.0，utils.selective_log_softmax 新增显式参数 temperature。"
updatedDate: 2026-12-12
---

## Comparing 1.13.0 with 1.14.0

Compare the signature of `trl.trainer.utils.selective_log_softmax` in 1.13.0 and 1.14.0. Start with the arguments your application passes by name.

- New named parameters · `temperature`, `row_mask`

## Inspect both wheels

The comparison uses `trl-1.13.0-py3-none-any.whl` and `trl-1.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trl-1.13.0-py3-none-any.whl" "trl.trainer.utils.selective_log_softmax"
python inspect_ai_wheel.py "trl-1.14.0-py3-none-any.whl" "trl.trainer.utils.selective_log_softmax"
```

[PyPI · 1.13.0 · 2026-09-10](https://pypi.org/project/trl/1.13.0/#files) · [PyPI · 1.14.0 · 2026-09-25](https://pypi.org/project/trl/1.14.0/#files)

## A regression check for your project

Take a working 1.13.0 call to `selective_log_softmax` and repeat it on 1.14.0 with the same arguments. Then pass `temperature` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.14.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

`trl.trainer.utils.selective_log_softmax` gained `temperature` with a default in 1.14.0. I would first replay the call used in 1.13.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `trl.trainer.utils.selective_log_softmax`? What test would tell you whether it still controls `temperature` after the move from 1.13.0 to 1.14.0?
