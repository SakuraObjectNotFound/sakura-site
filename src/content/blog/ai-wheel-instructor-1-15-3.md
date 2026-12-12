---
title: "instructor 1.15.3 · ResponseSchema.parse_tools appears in the wheel"
description: "A comparison of instructor 1.15.1 and 1.15.3 locates a change at ResponseSchema.parse_tools. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/instructor/1.15.3/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 instructor 1.15.1 与 1.15.3 的 Python 源文件，本次记录定位到 ResponseSchema.parse_tools。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `instructor.v2.core.function_calls.ResponseSchema.parse_tools` in 1.15.3. The corresponding path in the other wheel has no matching definition.

Named parameters: `completion`, `validation_context`, `strict`

Parameters with no declared default include `completion`.

## How to check the evidence

The comparison uses `instructor-1.15.1-py3-none-any.whl` and `instructor-1.15.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "instructor-1.15.1-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
python inspect_ai_wheel.py "instructor-1.15.3-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
```

[PyPI · 1.15.1 · 2026-04-03](https://pypi.org/project/instructor/1.15.1/#files) · [PyPI · 1.15.3 · 2026-06-15](https://pypi.org/project/instructor/1.15.3/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `parse_tools` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
