---
title: "weave 0.53.3 · WeaveClient.add_cost adds the named parameter cache_read_input_token_cost"
description: "Wrote your own list of allowed arguments? Time to dust it off. WeaveClient.add_cost names cache_read_input_token_cost explicitly in weave 0.53.3. The 0.53.2 signature leaves it off the list."
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/weave/0.53.3/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "如果你手写过参数白名单，现在适合翻出来看看。WeaveClient.add_cost 在 weave 0.53.3 明列了 cache_read_input_token_cost，0.53.2 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.53.2 with 0.53.3

Compare the signature of `weave.trace.weave_client.WeaveClient.add_cost` in 0.53.2 and 0.53.3. Start with the arguments your application passes by name.

- New named parameters · `cache_read_input_token_cost`, `cache_creation_input_token_cost`

## Inspect both wheels

The comparison uses `weave-0.53.2-py3-none-any.whl` and `weave-0.53.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weave-0.53.2-py3-none-any.whl" "weave.trace.weave_client.WeaveClient.add_cost"
python inspect_ai_wheel.py "weave-0.53.3-py3-none-any.whl" "weave.trace.weave_client.WeaveClient.add_cost"
```

[PyPI · 0.53.2 · 2026-07-16](https://pypi.org/project/weave/0.53.2/#files) · [PyPI · 0.53.3 · 2026-07-27](https://pypi.org/project/weave/0.53.3/#files)

## A regression check for your project

Take a working 0.53.2 call to `add_cost` and repeat it on 0.53.3 with the same arguments. Then pass `cache_read_input_token_cost` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.53.3.

[This month in AI](/ai/month/2026-07/)

## Reflections

`weave.trace.weave_client.WeaveClient.add_cost` gained `cache_read_input_token_cost` with a default in 0.53.3. I would first replay the call used in 0.53.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `weave.trace.weave_client.WeaveClient.add_cost`? What test would tell you whether it still controls `cache_read_input_token_cost` after the move from 0.53.2 to 0.53.3?
