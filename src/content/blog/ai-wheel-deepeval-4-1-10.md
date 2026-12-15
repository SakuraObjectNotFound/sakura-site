---
title: "deepeval 4.1.10 · EvaluationDataset.add_goldens_from_json_file adds the named parameter persona_key_name"
description: "EvaluationDataset.add_goldens_from_json_file names persona_key_name explicitly in deepeval 4.1.10. The 4.1.9 signature leaves it off the list. It’s on the nameplate now. Did your old code ever pass it?"
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://pypi.org/project/deepeval/4.1.10/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "EvaluationDataset.add_goldens_from_json_file 在 deepeval 4.1.10 明列了 persona_key_name，4.1.9 的签名没列这一项。新版把名字写在明处了，旧代码传过它吗？"
updatedDate: 2026-12-12
---

## Comparing 4.1.9 with 4.1.10

Compare the signature of `deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file` in 4.1.9 and 4.1.10. Start with the arguments your application passes by name.

- New named parameters · `persona_key_name`

## Inspect both wheels

The comparison uses `deepeval-4.1.9-py3-none-any.whl` and `deepeval-4.1.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "deepeval-4.1.9-py3-none-any.whl" "deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file"
python inspect_ai_wheel.py "deepeval-4.1.10-py3-none-any.whl" "deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file"
```

[PyPI · 4.1.9 · 2026-08-20](https://pypi.org/project/deepeval/4.1.9/#files) · [PyPI · 4.1.10 · 2026-08-21](https://pypi.org/project/deepeval/4.1.10/#files)

## A regression check for your project

Take a working 4.1.9 call to `add_goldens_from_json_file` and repeat it on 4.1.10 with the same arguments. Then pass `persona_key_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.1.10.

[This month in AI](/ai/month/2026-08/)

## Reflections

`deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file` gained `persona_key_name` with a default in 4.1.10. I would first replay the call used in 4.1.9, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `add_goldens_from_json_file` use when you omit `persona_key_name` in 4.1.10? Which observable result would you compare with 4.1.9?
