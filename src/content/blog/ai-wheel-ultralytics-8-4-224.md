---
title: "ultralytics 8.4.224 · engine.head_output_pattern appears in the wheel"
description: "A comparison of ultralytics 8.4.223 and 8.4.224 locates a change at engine.head_output_pattern. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/ultralytics/8.4.224/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 ultralytics 8.4.223 与 8.4.224 的 Python 源文件，本次记录定位到 engine.head_output_pattern。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 8.4.223 with 8.4.224

The inspected source contains a definition for `ultralytics.utils.export.engine.head_output_pattern` in 8.4.224. The corresponding path in the other wheel has no matching definition.

Named parameters: `graph`

Parameters with no declared default include `graph`.

## Inspect both wheels

The comparison uses `ultralytics-8.4.223-py3-none-any.whl` and `ultralytics-8.4.224-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.223-py3-none-any.whl" "ultralytics.utils.export.engine.head_output_pattern"
python inspect_ai_wheel.py "ultralytics-8.4.224-py3-none-any.whl" "ultralytics.utils.export.engine.head_output_pattern"
```

[PyPI · 8.4.223 · 2026-11-30](https://pypi.org/project/ultralytics/8.4.223/#files) · [PyPI · 8.4.224 · 2026-11-30](https://pypi.org/project/ultralytics/8.4.224/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `head_output_pattern`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would look up references to `head_output_pattern` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 8.4.223 and 8.4.224, where should it check whether `head_output_pattern` is available?
