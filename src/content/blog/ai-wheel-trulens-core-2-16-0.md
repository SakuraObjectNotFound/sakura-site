---
title: "trulens-core 2.16.0 · HookService.ingest adds the named parameter environ"
description: "Before copying the new example, ask the old wheel if it knows the name. HookService.ingest names environ explicitly in trulens-core 2.16.0. The 2.15.0 signature leaves it off the list."
pubDate: 2026-10-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-19", "source": "https://pypi.org/project/trulens-core/2.16.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "复制新版示例之前，先问问旧包认不认这个名字。HookService.ingest 在 trulens-core 2.16.0 明列了 environ，2.15.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 2.15.0 with 2.16.0

Compare the signature of `trulens.core.otel.client_hooks.service.HookService.ingest` in 2.15.0 and 2.16.0. Start with the arguments your application passes by name.

- New named parameters · `environ`

## Inspect both wheels

The comparison uses `trulens_core-2.15.0-py3-none-any.whl` and `trulens_core-2.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trulens_core-2.15.0-py3-none-any.whl" "trulens.core.otel.client_hooks.service.HookService.ingest"
python inspect_ai_wheel.py "trulens_core-2.16.0-py3-none-any.whl" "trulens.core.otel.client_hooks.service.HookService.ingest"
```

[PyPI · 2.15.0 · 2026-10-05](https://pypi.org/project/trulens-core/2.15.0/#files) · [PyPI · 2.16.0 · 2026-10-19](https://pypi.org/project/trulens-core/2.16.0/#files)

## A regression check for your project

Take a working 2.15.0 call to `ingest` and repeat it on 2.16.0 with the same arguments. Then pass `environ` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.16.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`trulens.core.otel.client_hooks.service.HookService.ingest` gained `environ` with a default in 2.16.0. I would first replay the call used in 2.15.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `ingest` use when you omit `environ` in 2.16.0? Which observable result would you compare with 2.15.0?
