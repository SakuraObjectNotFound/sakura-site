---
title: "mistralai 2.4.13 · Runs.list_runs adds the named parameter root_execution_id"
description: "Runs.list_runs names root_execution_id explicitly in mistralai 2.4.13. The 2.4.12 signature leaves it off the list. Wrote your own list of allowed arguments? Time to dust it off."
pubDate: 2026-06-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-19", "source": "https://pypi.org/project/mistralai/2.4.13/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "Runs.list_runs 在 mistralai 2.4.13 明列了 root_execution_id，2.4.12 的签名没列这一项。如果你手写过参数白名单，现在适合翻出来看看。"
updatedDate: 2026-12-12
---

## Comparing 2.4.12 with 2.4.13

Compare the signature of `mistralai.client.runs.Runs.list_runs` in 2.4.12 and 2.4.13. Start with the arguments your application passes by name.

- New named parameters · `root_execution_id`, `include_internal`

## Inspect both wheels

The comparison uses `mistralai-2.4.12-py3-none-any.whl` and `mistralai-2.4.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mistralai-2.4.12-py3-none-any.whl" "mistralai.client.runs.Runs.list_runs"
python inspect_ai_wheel.py "mistralai-2.4.13-py3-none-any.whl" "mistralai.client.runs.Runs.list_runs"
```

[PyPI · 2.4.12 · 2026-06-17](https://pypi.org/project/mistralai/2.4.12/#files) · [PyPI · 2.4.13 · 2026-06-19](https://pypi.org/project/mistralai/2.4.13/#files)

## A regression check for your project

Take a working 2.4.12 call to `list_runs` and repeat it on 2.4.13 with the same arguments. Then pass `root_execution_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.4.13.

[This month in AI](/ai/month/2026-06/)

## Reflections

`mistralai.client.runs.Runs.list_runs` gained `root_execution_id` with a default in 2.4.13. I would first replay the call used in 2.4.12, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mistralai.client.runs.Runs.list_runs`? What test would tell you whether it still controls `root_execution_id` after the move from 2.4.12 to 2.4.13?
