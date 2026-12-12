---
title: "supervision 0.30.5 · internal.metadata_values_equal appears in the wheel"
description: "A comparison of supervision 0.30.4 and 0.30.5 locates a change at internal.metadata_values_equal. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://pypi.org/project/supervision/0.30.5/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 supervision 0.30.4 与 0.30.5 的 Python 源文件，本次记录定位到 internal.metadata_values_equal。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.30.4 with 0.30.5

The inspected source contains a definition for `supervision.detection.utils.internal.metadata_values_equal` in 0.30.5. The corresponding path in the other wheel has no matching definition.

Named parameters: `value_a`, `value_b`

Parameters with no declared default include `value_a`, `value_b`.

## Inspect both wheels

The comparison uses `supervision-0.30.4-py3-none-any.whl` and `supervision-0.30.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "supervision-0.30.4-py3-none-any.whl" "supervision.detection.utils.internal.metadata_values_equal"
python inspect_ai_wheel.py "supervision-0.30.5-py3-none-any.whl" "supervision.detection.utils.internal.metadata_values_equal"
```

[PyPI · 0.30.4 · 2026-09-17](https://pypi.org/project/supervision/0.30.4/#files) · [PyPI · 0.30.5 · 2026-09-22](https://pypi.org/project/supervision/0.30.5/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `metadata_values_equal`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `metadata_values_equal` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 0.30.4 and 0.30.5, where should it check whether `metadata_values_equal` is available?
