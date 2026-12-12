---
title: "trulens-core 2.8.0 · RunDaoBase.list_all_runs appears in the wheel"
description: "A comparison of trulens-core 2.7.2 and 2.8.0 locates a change at RunDaoBase.list_all_runs. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/trulens-core/2.8.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 trulens-core 2.7.2 与 2.8.0 的 Python 源文件，本次记录定位到 RunDaoBase.list_all_runs。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.7.2 with 2.8.0

The inspected source contains a definition for `trulens.core.dao.run.RunDaoBase.list_all_runs` in 2.8.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `object_name`, `object_type`

Parameters with no declared default include `object_name`, `object_type`.

## Inspect both wheels

The comparison uses `trulens_core-2.7.2-py3-none-any.whl` and `trulens_core-2.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trulens_core-2.7.2-py3-none-any.whl" "trulens.core.dao.run.RunDaoBase.list_all_runs"
python inspect_ai_wheel.py "trulens_core-2.8.0-py3-none-any.whl" "trulens.core.dao.run.RunDaoBase.list_all_runs"
```

[PyPI · 2.7.2 · 2026-04-09](https://pypi.org/project/trulens-core/2.7.2/#files) · [PyPI · 2.8.0 · 2026-04-30](https://pypi.org/project/trulens-core/2.8.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `list_all_runs`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would look up references to `list_all_runs` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.7.2 and 2.8.0, where should it check whether `list_all_runs` is available?
