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
updatedDate: 2026-12-12
---

## Comparing 1.15.1 with 1.15.3

The inspected source contains a definition for `instructor.v2.core.function_calls.ResponseSchema.parse_tools` in 1.15.3. The corresponding path in the other wheel has no matching definition.

Named parameters: `completion`, `validation_context`, `strict`

Parameters with no declared default include `completion`.

## Inspect both wheels

The comparison uses `instructor-1.15.1-py3-none-any.whl` and `instructor-1.15.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "instructor-1.15.1-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
python inspect_ai_wheel.py "instructor-1.15.3-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
```

[PyPI · 1.15.1 · 2026-04-03](https://pypi.org/project/instructor/1.15.1/#files) · [PyPI · 1.15.3 · 2026-06-15](https://pypi.org/project/instructor/1.15.3/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `parse_tools`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `parse_tools` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.15.1 and 1.15.3, where should it check whether `parse_tools` is available?
