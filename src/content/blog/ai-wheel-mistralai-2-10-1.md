---
title: "mistralai 2.10.1 · Evaluations.create_pipeline_config adds the named parameter definitions"
description: "Comparing the 2.10.0 and 2.10.1 Python distributions reveals a change to Evaluations.create_pipeline_config. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-15", "source": "https://pypi.org/project/mistralai/2.10.1/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 2.10.0 和 2.10.1 两份 Python 发行文件，Evaluations.create_pipeline_config 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.10.0 with 2.10.1

Compare the signature of `mistralai.client.evaluations.Evaluations.create_pipeline_config` in 2.10.0 and 2.10.1. Start with the arguments your application passes by name.

- New named parameters · `definitions`
- Names found only in the earlier definition · `definition`, `slug`, `group`
- New names without a default · `definitions`
- Names formerly required in the definition · `definition`

## Inspect both wheels

The comparison uses `mistralai-2.10.0-py3-none-any.whl` and `mistralai-2.10.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mistralai-2.10.0-py3-none-any.whl" "mistralai.client.evaluations.Evaluations.create_pipeline_config"
python inspect_ai_wheel.py "mistralai-2.10.1-py3-none-any.whl" "mistralai.client.evaluations.Evaluations.create_pipeline_config"
```

[PyPI · 2.10.0 · 2026-09-09](https://pypi.org/project/mistralai/2.10.0/#files) · [PyPI · 2.10.1 · 2026-09-15](https://pypi.org/project/mistralai/2.10.1/#files)

## A regression check for your project

Find a call to `create_pipeline_config` in your tests that worked with 2.10.0. Bind its arguments against the 2.10.1 signature. Record where `definitions` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-09/)

## Reflections

`mistralai.client.evaluations.Evaluations.create_pipeline_config` requires `definitions` in 2.10.1. The name `definition` from 2.10.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `mistralai.client.evaluations.Evaluations.create_pipeline_config`? What test would tell you whether it still controls `definitions` after the move from 2.10.0 to 2.10.1?
