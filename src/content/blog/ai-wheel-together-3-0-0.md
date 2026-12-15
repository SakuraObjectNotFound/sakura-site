---
title: "together 3.0.0 · EndpointsResource.retrieve adds the named parameter id"
description: "Meet the new arrival. Did it bring a default? EndpointsResource.retrieve names id explicitly in together 3.0.0. The 2.42.0 signature leaves it off the list."
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/together/3.0.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？EndpointsResource.retrieve 在 together 3.0.0 明列了 id，2.42.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 2.42.0 with 3.0.0

Compare the signature of `together.resources.endpoints.endpoints.EndpointsResource.retrieve` in 2.42.0 and 3.0.0. Start with the arguments your application passes by name.

- New named parameters · `id`, `project_id`
- Names found only in the earlier definition · `endpoint_id`
- New names without a default · `id`
- Names formerly required in the definition · `endpoint_id`

## Inspect both wheels

The comparison uses `together-2.42.0-py3-none-any.whl` and `together-3.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "together-2.42.0-py3-none-any.whl" "together.resources.endpoints.endpoints.EndpointsResource.retrieve"
python inspect_ai_wheel.py "together-3.0.0-py3-none-any.whl" "together.resources.endpoints.endpoints.EndpointsResource.retrieve"
```

[PyPI · 2.42.0 · 2026-10-18](https://pypi.org/project/together/2.42.0/#files) · [PyPI · 3.0.0 · 2026-10-22](https://pypi.org/project/together/3.0.0/#files)

## A regression check for your project

Find a call to `retrieve` in your tests that worked with 2.42.0. Bind its arguments against the 3.0.0 signature. Record where `id` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-10/)

## Reflections

`together.resources.endpoints.endpoints.EndpointsResource.retrieve` requires `id` in 3.0.0. The name `endpoint_id` from 2.42.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `together.resources.endpoints.endpoints.EndpointsResource.retrieve`? What test would tell you whether it still controls `id` after the move from 2.42.0 to 3.0.0?
