---
title: "instructor 1.15.3 · ResponseSchema.parse_tools appears in the wheel"
description: "instructor 1.15.3 defines ResponseSchema.parse_tools. The same path in 1.15.1 has no matching definition. Before blaming autocomplete, see which release your editor opened."
pubDate: 2026-06-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-15", "source": "https://pypi.org/project/instructor/1.15.3/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "instructor 1.15.1 → 1.15.3，新版源码里找到了 ResponseSchema.parse_tools，旧包同一路径没有对应定义。别急着怪编辑器没补全，先看它打开的是哪一版。"
updatedDate: 2026-12-12
---

## Comparing 1.15.1 with 1.15.3

The inspected source contains a definition for `instructor.v2.core.function_calls.ResponseSchema.parse_tools` in 1.15.3. The corresponding path in the other wheel has no matching definition.

Named parameters: `completion`, `validation_context`, `strict`

Parameters with no declared default include `completion`.

## Inspect both wheels

The comparison uses `instructor-1.15.1-py3-none-any.whl` and `instructor-1.15.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "instructor-1.15.1-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
python inspect_ai_wheel.py "instructor-1.15.3-py3-none-any.whl" "instructor.v2.core.function_calls.ResponseSchema.parse_tools"
```

[PyPI · 1.15.1 · 2026-04-03](https://pypi.org/project/instructor/1.15.1/#files) · [PyPI · 1.15.3 · 2026-06-15](https://pypi.org/project/instructor/1.15.3/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `parse_tools`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

The 1.15.3 source contains a synchronous definition for `instructor.v2.core.function_calls.ResponseSchema.parse_tools`. The scan found none at that path in 1.15.1. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.15.1 and 1.15.3, where should it check whether `parse_tools` is available?
