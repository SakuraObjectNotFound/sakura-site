---
title: "albucore 0.1.6 · weighted.multiply_add_numkong appears in the wheel"
description: "A comparison of albucore 0.1.5 and 0.1.6 locates a change at weighted.multiply_add_numkong. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/albucore/0.1.6/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 albucore 0.1.5 与 0.1.6 的 Python 源文件，本次记录定位到 weighted.multiply_add_numkong。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `albucore.weighted.multiply_add_numkong` in 0.1.6. The corresponding path in the other wheel has no matching definition.

Named parameters: `img`, `factor`, `value`

Parameters with no declared default include `img`, `factor`, `value`.

## How to check the evidence

The comparison uses `albucore-0.1.5-py3-none-any.whl` and `albucore-0.1.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "albucore-0.1.5-py3-none-any.whl" "albucore.weighted.multiply_add_numkong"
python inspect_ai_wheel.py "albucore-0.1.6-py3-none-any.whl" "albucore.weighted.multiply_add_numkong"
```

[PyPI · 0.1.5 · 2026-04-07](https://pypi.org/project/albucore/0.1.5/#files) · [PyPI · 0.1.6 · 2026-04-29](https://pypi.org/project/albucore/0.1.6/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would look up references to `multiply_add_numkong` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to weighted.multiply_add_numkong before release?
