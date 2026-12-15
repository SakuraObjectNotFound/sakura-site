---
title: "trulens-core 2.17.0 · Endpoint.track_all_costs adds the named parameter with_anthropic"
description: "Is your wrapper still reading the old script? Compare Endpoint.track_all_costs in trulens-core 2.16.0 and 2.17.0. The newer signature names with_anthropic explicitly."
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/trulens-core/2.17.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "包装函数还背着旧台词吗？从 trulens-core 2.16.0 升到 2.17.0，with_anthropic 出现在 Endpoint.track_all_costs 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.16.0 with 2.17.0

Compare the signature of `trulens.core.feedback.endpoint.Endpoint.track_all_costs` in 2.16.0 and 2.17.0. Start with the arguments your application passes by name.

- New named parameters · `with_anthropic`, `with_google`

## Inspect both wheels

The comparison uses `trulens_core-2.16.0-py3-none-any.whl` and `trulens_core-2.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trulens_core-2.16.0-py3-none-any.whl" "trulens.core.feedback.endpoint.Endpoint.track_all_costs"
python inspect_ai_wheel.py "trulens_core-2.17.0-py3-none-any.whl" "trulens.core.feedback.endpoint.Endpoint.track_all_costs"
```

[PyPI · 2.16.0 · 2026-10-19](https://pypi.org/project/trulens-core/2.16.0/#files) · [PyPI · 2.17.0 · 2026-12-04](https://pypi.org/project/trulens-core/2.17.0/#files)

## A regression check for your project

Take a working 2.16.0 call to `track_all_costs` and repeat it on 2.17.0 with the same arguments. Then pass `with_anthropic` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.17.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`trulens.core.feedback.endpoint.Endpoint.track_all_costs` gained `with_anthropic` with a default in 2.17.0. I would first replay the call used in 2.16.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `trulens.core.feedback.endpoint.Endpoint.track_all_costs`? What test would tell you whether it still controls `with_anthropic` after the move from 2.16.0 to 2.17.0?
