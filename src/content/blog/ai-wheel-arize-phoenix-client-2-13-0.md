---
title: "arize-phoenix-client 2.13.0 · config.get_base_url adds the named parameter credential_source"
description: "Start this round of spot the difference inside the parentheses. config.get_base_url names credential_source explicitly in arize-phoenix-client 2.13.0. The 2.12.0 signature leaves it off the list."
pubDate: 2026-07-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-12", "source": "https://pypi.org/project/arize-phoenix-client/2.13.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "这次找不同，从括号里开始。config.get_base_url 在 arize-phoenix-client 2.13.0 明列了 credential_source，2.12.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 2.12.0 with 2.13.0

Compare the signature of `phoenix.client.utils.config.get_base_url` in 2.12.0 and 2.13.0. Start with the arguments your application passes by name.

- New named parameters · `credential_source`

## Inspect both wheels

The comparison uses `arize_phoenix_client-2.12.0-py3-none-any.whl` and `arize_phoenix_client-2.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.12.0-py3-none-any.whl" "phoenix.client.utils.config.get_base_url"
python inspect_ai_wheel.py "arize_phoenix_client-2.13.0-py3-none-any.whl" "phoenix.client.utils.config.get_base_url"
```

[PyPI · 2.12.0 · 2026-07-03](https://pypi.org/project/arize-phoenix-client/2.12.0/#files) · [PyPI · 2.13.0 · 2026-07-12](https://pypi.org/project/arize-phoenix-client/2.13.0/#files)

## A regression check for your project

Take a working 2.12.0 call to `get_base_url` and repeat it on 2.13.0 with the same arguments. Then pass `credential_source` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.13.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

`phoenix.client.utils.config.get_base_url` gained `credential_source` with a default in 2.13.0. I would first replay the call used in 2.12.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `get_base_url` use when you omit `credential_source` in 2.13.0? Which observable result would you compare with 2.12.0?
