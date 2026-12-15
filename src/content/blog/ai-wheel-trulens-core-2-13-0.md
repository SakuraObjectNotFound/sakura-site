---
title: "trulens-core 2.13.0 · DB.get_records_and_feedback adds the named parameter matched_record_ids"
description: "A new name in the signature. Check the small print before filling it in. Compare DB.get_records_and_feedback in trulens-core 2.12.0 and 2.13.0. The newer signature names matched_record_ids explicitly."
pubDate: 2026-08-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-14", "source": "https://pypi.org/project/trulens-core/2.13.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。从 trulens-core 2.12.0 升到 2.13.0，matched_record_ids 出现在 DB.get_records_and_feedback 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.12.0 with 2.13.0

Compare the signature of `trulens.core.database.base.DB.get_records_and_feedback` in 2.12.0 and 2.13.0. Start with the arguments your application passes by name.

- New named parameters · `matched_record_ids`, `include_conversation_context`, `start_time`, `end_time`

## Inspect both wheels

The comparison uses `trulens_core-2.12.0-py3-none-any.whl` and `trulens_core-2.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trulens_core-2.12.0-py3-none-any.whl" "trulens.core.database.base.DB.get_records_and_feedback"
python inspect_ai_wheel.py "trulens_core-2.13.0-py3-none-any.whl" "trulens.core.database.base.DB.get_records_and_feedback"
```

[PyPI · 2.12.0 · 2026-08-06](https://pypi.org/project/trulens-core/2.12.0/#files) · [PyPI · 2.13.0 · 2026-08-14](https://pypi.org/project/trulens-core/2.13.0/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

`trulens.core.database.base.DB.get_records_and_feedback` gained `matched_record_ids` with a default in 2.13.0. I would first replay the call used in 2.12.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `trulens.core.database.base.DB.get_records_and_feedback`? What test would tell you whether it still controls `matched_record_ids` after the move from 2.12.0 to 2.13.0?
