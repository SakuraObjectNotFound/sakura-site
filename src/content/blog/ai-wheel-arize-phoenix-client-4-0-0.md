---
title: "arize-phoenix-client 4.0.0 · Prompts.create adds the named parameter tags"
description: "Calling by name? Check your address book. arize-phoenix-client 4.0.0 adds tags to the named parameters of Prompts.create compared with 3.8.0."
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/arize-phoenix-client/4.0.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "按名字传参的朋友，请核对一下通讯录。arize-phoenix-client 3.8.0 → 4.0.0，Prompts.create 新增显式参数 tags。"
updatedDate: 2026-12-12
---

## Comparing 3.8.0 with 4.0.0

Compare the signature of `phoenix.client.resources.prompts.Prompts.create` in 3.8.0 and 4.0.0. Start with the arguments your application passes by name.

- New named parameters · `tags`

## Inspect both wheels

The comparison uses `arize_phoenix_client-3.8.0-py3-none-any.whl` and `arize_phoenix_client-4.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-3.8.0-py3-none-any.whl" "phoenix.client.resources.prompts.Prompts.create"
python inspect_ai_wheel.py "arize_phoenix_client-4.0.0-py3-none-any.whl" "phoenix.client.resources.prompts.Prompts.create"
```

[PyPI · 3.8.0 · 2026-11-23](https://pypi.org/project/arize-phoenix-client/3.8.0/#files) · [PyPI · 4.0.0 · 2026-12-10](https://pypi.org/project/arize-phoenix-client/4.0.0/#files)

## A regression check for your project

Take a working 3.8.0 call to `create` and repeat it on 4.0.0 with the same arguments. Then pass `tags` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.0.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`phoenix.client.resources.prompts.Prompts.create` gained `tags` with a default in 4.0.0. I would first replay the call used in 3.8.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create` use when you omit `tags` in 4.0.0? Which observable result would you compare with 3.8.0?
