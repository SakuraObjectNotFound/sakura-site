---
title: "crewai 1.15.33 · InternalInstructor.to_pydantic_with_completion appears in the wheel"
description: "A comparison of crewai 1.15.32 and 1.15.33 locates a change at InternalInstructor.to_pydantic_with_completion. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/crewai/1.15.33/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 crewai 1.15.32 与 1.15.33 的 Python 源文件，本次记录定位到 InternalInstructor.to_pydantic_with_completion。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.15.32 with 1.15.33

The inspected source contains a definition for `crewai.utilities.internal_instructor.InternalInstructor.to_pydantic_with_completion` in 1.15.33. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `crewai-1.15.32-py3-none-any.whl` and `crewai-1.15.33-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.15.32-py3-none-any.whl" "crewai.utilities.internal_instructor.InternalInstructor.to_pydantic_with_completion"
python inspect_ai_wheel.py "crewai-1.15.33-py3-none-any.whl" "crewai.utilities.internal_instructor.InternalInstructor.to_pydantic_with_completion"
```

[PyPI · 1.15.32 · 2026-10-27](https://pypi.org/project/crewai/1.15.32/#files) · [PyPI · 1.15.33 · 2026-10-28](https://pypi.org/project/crewai/1.15.33/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `to_pydantic_with_completion`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would look up references to `to_pydantic_with_completion` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.15.32 and 1.15.33, where should it check whether `to_pydantic_with_completion` is available?
