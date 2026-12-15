---
title: "xgboost 3.2.0 · Booster.boost adds the named parameter fobj"
description: "Compare Booster.boost in xgboost 3.1.3 and 3.2.0. The newer signature names fobj explicitly. A new face on the parameter list. Can your wrapper pass it through?"
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/xgboost/3.2.0/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "从 xgboost 3.1.3 升到 3.2.0，fobj 出现在 Booster.boost 的显式形参里。参数表有了新面孔，看看封装层能不能把它递进去。"
updatedDate: 2026-12-12
---

## Comparing 3.1.3 with 3.2.0

Compare the signature of `xgboost.core.Booster.boost` in 3.1.3 and 3.2.0. Start with the arguments your application passes by name.

- New named parameters · `fobj`
- Names formerly required in the definition · `grad`, `hess`

## Inspect both wheels

The comparison uses `xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl` and `xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl" "xgboost.core.Booster.boost"
python inspect_ai_wheel.py "xgboost-3.2.0-py3-none-macosx_12_0_arm64.whl" "xgboost.core.Booster.boost"
```

[PyPI · 3.1.3 · 2026-01-10](https://pypi.org/project/xgboost/3.1.3/#files) · [PyPI · 3.2.0 · 2026-02-10](https://pypi.org/project/xgboost/3.2.0/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`xgboost.core.Booster.boost` still accepts `grad` in 3.2.0, but callers can now omit it. I would replay the value used with 3.1.3 before dropping the argument to see what the default actually changes.

## A question to consider

What value does `boost` use when you omit `fobj` in 3.2.0? Which observable result would you compare with 3.1.3?
