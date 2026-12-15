---
title: "openai 3.60.0 · Responses.compact adds the named parameter safety_identifier"
description: "openai 3.60.0 adds safety_identifier to the named parameters of Responses.compact compared with 3.59.0. Before copying the new example, ask the old wheel if it knows the name."
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/openai/3.60.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "openai 3.59.0 → 3.60.0，Responses.compact 新增显式参数 safety_identifier。复制新版示例之前，先问问旧包认不认这个名字。"
updatedDate: 2026-12-12
---

## Comparing 3.59.0 with 3.60.0

Compare the signature of `openai.resources.responses.responses.Responses.compact` in 3.59.0 and 3.60.0. Start with the arguments your application passes by name.

- New named parameters · `safety_identifier`

## Inspect both wheels

The comparison uses `openai-3.59.0-py3-none-any.whl` and `openai-3.60.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai-3.59.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
python inspect_ai_wheel.py "openai-3.60.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
```

[PyPI · 3.59.0 · 2026-11-24](https://pypi.org/project/openai/3.59.0/#files) · [PyPI · 3.60.0 · 2026-11-26](https://pypi.org/project/openai/3.60.0/#files)

## A regression check for your project

Take a working 3.59.0 call to `compact` and repeat it on 3.60.0 with the same arguments. Then pass `safety_identifier` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.60.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

`openai.resources.responses.responses.Responses.compact` gained `safety_identifier` with a default in 3.60.0. I would first replay the call used in 3.59.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `compact` use when you omit `safety_identifier` in 3.60.0? Which observable result would you compare with 3.59.0?
