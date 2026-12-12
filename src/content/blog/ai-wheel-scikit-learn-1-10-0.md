---
title: "scikit-learn 1.10.0 · estimator_checks.check_array_api_input adds the named parameter X_ns_and_device"
description: "Comparing the 1.9.1 and 1.10.0 Python distributions reveals a change to estimator_checks.check_array_api_input. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/scikit-learn/1.10.0/#files", "publisher": "scikit-learn · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 scikit-learn 的 1.9.1 和 1.10.0 两份 Python 发行文件，estimator_checks.check_array_api_input 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.9.1 with 1.10.0

Compare the signature of `sklearn.utils.estimator_checks.check_array_api_input` in 1.9.1 and 1.10.0. Start with the arguments your application passes by name.

- New named parameters · `X_ns_and_device`, `other_ns_and_device`, `check_name`
- Names found only in the earlier definition · `array_namespace`, `device_name`
- New names without a default · `X_ns_and_device`
- Names formerly required in the definition · `array_namespace`

## Inspect both wheels

The comparison uses `scikit_learn-1.9.1-cp313-cp313-win_arm64.whl` and `scikit_learn-1.10.0-cp313-cp313-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "scikit_learn-1.9.1-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
python inspect_ai_wheel.py "scikit_learn-1.10.0-cp313-cp313-win_arm64.whl" "sklearn.utils.estimator_checks.check_array_api_input"
```

[PyPI · 1.9.1 · 2026-09-10](https://pypi.org/project/scikit-learn/1.9.1/#files) · [PyPI · 1.10.0 · 2026-12-09](https://pypi.org/project/scikit-learn/1.10.0/#files)

## A regression check for your project

Find a call to `check_array_api_input` in your tests that worked with 1.9.1. Bind its arguments against the 1.10.0 signature. Record where `X_ns_and_device` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `X_ns_and_device` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `X_ns_and_device`? What should happen if it reaches `check_array_api_input` without that value?
