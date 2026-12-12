---
title: "openinference-instrumentation 0.1.84 · config.get_current_trace_config appears in the wheel"
description: "A comparison of openinference-instrumentation 0.1.83 and 0.1.84 locates a change at config.get_current_trace_config. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/openinference-instrumentation/0.1.84/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 openinference-instrumentation 0.1.83 与 0.1.84 的 Python 源文件，本次记录定位到 config.get_current_trace_config。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.1.83 with 0.1.84

The inspected source contains a definition for `openinference.instrumentation.config.get_current_trace_config` in 0.1.84. The corresponding path in the other wheel has no matching definition.

Named parameters: `default`

Parameters with no declared default include `default`.

## Inspect both wheels

The comparison uses `openinference_instrumentation-0.1.83-py3-none-any.whl` and `openinference_instrumentation-0.1.84-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.83-py3-none-any.whl" "openinference.instrumentation.config.get_current_trace_config"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.84-py3-none-any.whl" "openinference.instrumentation.config.get_current_trace_config"
```

[PyPI · 0.1.83 · 2026-11-21](https://pypi.org/project/openinference-instrumentation/0.1.83/#files) · [PyPI · 0.1.84 · 2026-12-03](https://pypi.org/project/openinference-instrumentation/0.1.84/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `get_current_trace_config`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would look up references to `get_current_trace_config` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 0.1.83 and 0.1.84, where should it check whether `get_current_trace_config` is available?
