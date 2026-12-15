---
title: "trulens-core 2.5.3 · trace_compression.compress_trace_for_feedback adds the named parameter preserve_plan"
description: "Calling by name? Check your address book. Compare trace_compression.compress_trace_for_feedback in trulens-core 2.5.2 and 2.5.3. The newer signature names preserve_plan explicitly."
pubDate: 2026-01-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-15", "source": "https://pypi.org/project/trulens-core/2.5.3/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "按名字传参的朋友，请核对一下通讯录。从 trulens-core 2.5.2 升到 2.5.3，preserve_plan 出现在 trace_compression.compress_trace_for_feedback 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.5.2 with 2.5.3

Compare the signature of `trulens.core.utils.trace_compression.compress_trace_for_feedback` in 2.5.2 and 2.5.3. Start with the arguments your application passes by name.

- New named parameters · `preserve_plan`, `target_token_limit`

## Inspect both wheels

The comparison uses `trulens_core-2.5.2-py3-none-any.whl` and `trulens_core-2.5.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trulens_core-2.5.2-py3-none-any.whl" "trulens.core.utils.trace_compression.compress_trace_for_feedback"
python inspect_ai_wheel.py "trulens_core-2.5.3-py3-none-any.whl" "trulens.core.utils.trace_compression.compress_trace_for_feedback"
```

[PyPI · 2.5.2 · 2025-12-11](https://pypi.org/project/trulens-core/2.5.2/#files) · [PyPI · 2.5.3 · 2026-01-15](https://pypi.org/project/trulens-core/2.5.3/#files)

## A regression check for your project

Take a working 2.5.2 call to `compress_trace_for_feedback` and repeat it on 2.5.3 with the same arguments. Then pass `preserve_plan` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.5.3.

[This month in AI](/ai/month/2026-01/)

## Reflections

`trulens.core.utils.trace_compression.compress_trace_for_feedback` gained `preserve_plan` with a default in 2.5.3. I would first replay the call used in 2.5.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `trulens.core.utils.trace_compression.compress_trace_for_feedback`? What test would tell you whether it still controls `preserve_plan` after the move from 2.5.2 to 2.5.3?
