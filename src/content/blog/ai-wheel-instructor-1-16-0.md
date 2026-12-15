---
title: "instructor 1.16.0 · Response.create adds the named parameter token_budget"
description: "Meet the new arrival. Did it bring a default? Response.create names token_budget explicitly in instructor 1.16.0. The 1.15.4 signature leaves it off the list."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/instructor/1.16.0/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？Response.create 在 instructor 1.16.0 明列了 token_budget，1.15.4 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.15.4 with 1.16.0

Compare the signature of `instructor.v2.core.client.Response.create` in 1.15.4 and 1.16.0. Start with the arguments your application passes by name.

- New named parameters · `token_budget`

## Inspect both wheels

The comparison uses `instructor-1.15.4-py3-none-any.whl` and `instructor-1.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "instructor-1.15.4-py3-none-any.whl" "instructor.v2.core.client.Response.create"
python inspect_ai_wheel.py "instructor-1.16.0-py3-none-any.whl" "instructor.v2.core.client.Response.create"
```

[PyPI · 1.15.4 · 2026-06-28](https://pypi.org/project/instructor/1.15.4/#files) · [PyPI · 1.16.0 · 2026-08-27](https://pypi.org/project/instructor/1.16.0/#files)

## A regression check for your project

Take a working 1.15.4 call to `create` and repeat it on 1.16.0 with the same arguments. Then pass `token_budget` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.16.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

`instructor.v2.core.client.Response.create` gained `token_budget` with a default in 1.16.0. I would first replay the call used in 1.15.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create` use when you omit `token_budget` in 1.16.0? Which observable result would you compare with 1.15.4?
