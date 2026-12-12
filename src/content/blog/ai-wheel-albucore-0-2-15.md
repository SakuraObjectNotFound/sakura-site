---
title: "albucore 0.2.15 · remap3d.remap3d appears in the wheel"
description: "A comparison of albucore 0.2.14 and 0.2.15 locates a change at remap3d.remap3d. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://pypi.org/project/albucore/0.2.15/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 albucore 0.2.14 与 0.2.15 的 Python 源文件，本次记录定位到 remap3d.remap3d。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `albucore.remap3d.remap3d` in 0.2.15. The corresponding path in the other wheel has no matching definition.

Named parameters: `volume`, `sampling_grid`, `interpolation`, `border_mode`, `border_value`

Parameters with no declared default include `volume`, `sampling_grid`.

## How to check the evidence

The comparison uses `albucore-0.2.14-py3-none-any.whl` and `albucore-0.2.15-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "albucore-0.2.14-py3-none-any.whl" "albucore.remap3d.remap3d"
python inspect_ai_wheel.py "albucore-0.2.15-py3-none-any.whl" "albucore.remap3d.remap3d"
```

[PyPI · 0.2.14 · 2026-08-24](https://pypi.org/project/albucore/0.2.14/#files) · [PyPI · 0.2.15 · 2026-08-25](https://pypi.org/project/albucore/0.2.15/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would look up references to `remap3d` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to remap3d.remap3d before release?
