---
title: "trulens-core 2.14.0 · parsers.parse_opencode appears in the wheel"
description: "A comparison of trulens-core 2.13.1 and 2.14.0 locates a change at parsers.parse_opencode. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-03", "source": "https://pypi.org/project/trulens-core/2.14.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 trulens-core 2.13.1 与 2.14.0 的 Python 源文件，本次记录定位到 parsers.parse_opencode。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.13.1 with 2.14.0

The inspected source contains a definition for `trulens.core.otel.client_hooks.parsers.parse_opencode` in 2.14.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `payload`

Parameters with no declared default include `payload`.

## Inspect both wheels

The comparison uses `trulens_core-2.13.1-py3-none-any.whl` and `trulens_core-2.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trulens_core-2.13.1-py3-none-any.whl" "trulens.core.otel.client_hooks.parsers.parse_opencode"
python inspect_ai_wheel.py "trulens_core-2.14.0-py3-none-any.whl" "trulens.core.otel.client_hooks.parsers.parse_opencode"
```

[PyPI · 2.13.1 · 2026-08-20](https://pypi.org/project/trulens-core/2.13.1/#files) · [PyPI · 2.14.0 · 2026-09-03](https://pypi.org/project/trulens-core/2.14.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `parse_opencode`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `parse_opencode` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.13.1 and 2.14.0, where should it check whether `parse_opencode` is available?
