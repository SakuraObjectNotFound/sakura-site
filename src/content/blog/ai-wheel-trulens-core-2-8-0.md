---
title: "trulens-core 2.8.0 · RunDaoBase.list_all_runs appears in the wheel"
description: "trulens-core 2.8.0 defines RunDaoBase.list_all_runs. The same path in 2.7.2 has no matching definition. Two roll calls at the same path. Only the new release answers."
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/trulens-core/2.8.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "trulens-core 2.7.2 → 2.8.0，新版源码里找到了 RunDaoBase.list_all_runs，旧包同一路径没有对应定义。同一路径两次点名，只有新版答了到。"
updatedDate: 2026-12-12
---

## Comparing 2.7.2 with 2.8.0

The inspected source contains a definition for `trulens.core.dao.run.RunDaoBase.list_all_runs` in 2.8.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `object_name`, `object_type`

Parameters with no declared default include `object_name`, `object_type`.

## Inspect both wheels

The comparison uses `trulens_core-2.7.2-py3-none-any.whl` and `trulens_core-2.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trulens_core-2.7.2-py3-none-any.whl" "trulens.core.dao.run.RunDaoBase.list_all_runs"
python inspect_ai_wheel.py "trulens_core-2.8.0-py3-none-any.whl" "trulens.core.dao.run.RunDaoBase.list_all_runs"
```

[PyPI · 2.7.2 · 2026-04-09](https://pypi.org/project/trulens-core/2.7.2/#files) · [PyPI · 2.8.0 · 2026-04-30](https://pypi.org/project/trulens-core/2.8.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `list_all_runs`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-04/)

## Reflections

The 2.8.0 source contains a synchronous definition for `trulens.core.dao.run.RunDaoBase.list_all_runs`. The scan found none at that path in 2.7.2. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.7.2 and 2.8.0, where should it check whether `list_all_runs` is available?
