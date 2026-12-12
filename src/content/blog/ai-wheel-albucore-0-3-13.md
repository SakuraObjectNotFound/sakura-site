---
title: "albucore 0.3.13 · torch_backend.sqrt_uint8_torch appears in the wheel"
description: "A comparison of albucore 0.3.12 and 0.3.13 locates a change at torch_backend.sqrt_uint8_torch. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://pypi.org/project/albucore/0.3.13/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 albucore 0.3.12 与 0.3.13 的 Python 源文件，本次记录定位到 torch_backend.sqrt_uint8_torch。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `albucore.torch_backend.sqrt_uint8_torch` in 0.3.13. The corresponding path in the other wheel has no matching definition.

Named parameters: `array`, `minimum_elements`, `out`

Parameters with no declared default include `array`, `minimum_elements`.

## How to check the evidence

The comparison uses `albucore-0.3.12-py3-none-any.whl` and `albucore-0.3.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "albucore-0.3.12-py3-none-any.whl" "albucore.torch_backend.sqrt_uint8_torch"
python inspect_ai_wheel.py "albucore-0.3.13-py3-none-any.whl" "albucore.torch_backend.sqrt_uint8_torch"
```

[PyPI · 0.3.12 · 2026-11-23](https://pypi.org/project/albucore/0.3.12/#files) · [PyPI · 0.3.13 · 2026-11-24](https://pypi.org/project/albucore/0.3.13/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would look up references to `sqrt_uint8_torch` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to torch_backend.sqrt_uint8_torch before release?
