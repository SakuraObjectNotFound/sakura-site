---
title: "trulens-core 2.13.0 · DB.get_records_and_feedback adds the named parameter matched_record_ids"
description: "Comparing the 2.12.0 and 2.13.0 Python distributions reveals a change to DB.get_records_and_feedback. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-14", "source": "https://pypi.org/project/trulens-core/2.13.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 trulens-core 的 2.12.0 和 2.13.0 两份 Python 发行文件，DB.get_records_and_feedback 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.12.0 with 2.13.0

Compare the signature of `trulens.core.database.base.DB.get_records_and_feedback` in 2.12.0 and 2.13.0. Start with the arguments your application passes by name.

- New named parameters · `matched_record_ids`, `include_conversation_context`, `start_time`, `end_time`

## Inspect both wheels

The comparison uses `trulens_core-2.12.0-py3-none-any.whl` and `trulens_core-2.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trulens_core-2.12.0-py3-none-any.whl" "trulens.core.database.base.DB.get_records_and_feedback"
python inspect_ai_wheel.py "trulens_core-2.13.0-py3-none-any.whl" "trulens.core.database.base.DB.get_records_and_feedback"
```

[PyPI · 2.12.0 · 2026-08-06](https://pypi.org/project/trulens-core/2.12.0/#files) · [PyPI · 2.13.0 · 2026-08-14](https://pypi.org/project/trulens-core/2.13.0/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `matched_record_ids` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_records_and_feedback` use when you omit `matched_record_ids` in 2.13.0? Which observable result would you compare with 2.12.0?
