---
title: "deepeval 4.1.10 · EvaluationDataset.add_goldens_from_json_file adds the named parameter persona_key_name"
description: "Comparing the 4.1.9 and 4.1.10 Python distributions reveals a change to EvaluationDataset.add_goldens_from_json_file. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://pypi.org/project/deepeval/4.1.10/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 4.1.9 和 4.1.10 两份 Python 发行文件，EvaluationDataset.add_goldens_from_json_file 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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
