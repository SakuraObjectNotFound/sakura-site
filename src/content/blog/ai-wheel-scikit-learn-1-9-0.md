---
title: "scikit-learn 1.9.0 · estimator_checks.check_array_api_input adds the named parameter device_name"
description: "Comparing the 1.8.0 and 1.9.0 Python distributions reveals a change to estimator_checks.check_array_api_input. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-02", "source": "https://pypi.org/project/scikit-learn/1.9.0/#files", "publisher": "scikit-learn · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 scikit-learn 的 1.8.0 和 1.9.0 两份 Python 发行文件，estimator_checks.check_array_api_input 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.8.0 with 1.9.0

Compare the signature of `sklearn.utils.estimator_checks.check_array_api_input` in 1.8.0 and 1.9.0. Start with the arguments your application passes by name.

- New named parameters · `device_name`, `expect_only_array_outputs`
- Names found only in the earlier definition · `device`

## Inspect both wheels

The comparison uses `scikit_learn-1.8.0-cp313-cp313-win_arm64.whl` and `scikit_learn-1.9.0-cp313-cp313-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "scikit_learn-1.8.0-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
python inspect_ai_wheel.py "scikit_learn-1.9.0-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
```

[PyPI · 1.8.0 · 2025-12-10](https://pypi.org/project/scikit-learn/1.8.0/#files) · [PyPI · 1.9.0 · 2026-06-02](https://pypi.org/project/scikit-learn/1.9.0/#files)

## A regression check for your project

Search your call sites for `device`. Trace one value through the wrapper down to `check_array_api_input`. Test the call with the same input on 1.8.0 and 1.9.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-06/)

## Reflections

For `scikit-learn 1.9.0`, I would search configuration dictionaries for `device`. The signature of `sklearn.utils.estimator_checks.check_array_api_input` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `sklearn.utils.estimator_checks.check_array_api_input`? What test would tell you whether it still controls `device` after the move from 1.8.0 to 1.9.0?
