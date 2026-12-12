---
title: "fireworks-ai 1.2.11 · DeploymentSampler.async_completions_stream adds the named parameter prompt_cache_key"
description: "Comparing the 1.2.10 and 1.2.11 Python distributions reveals a change to DeploymentSampler.async_completions_stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-31", "source": "https://pypi.org/project/fireworks-ai/1.2.11/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 fireworks-ai 的 1.2.10 和 1.2.11 两份 Python 发行文件，DeploymentSampler.async_completions_stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.2.10 with 1.2.11

Compare the signature of `fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream` in 1.2.10 and 1.2.11. Start with the arguments your application passes by name.

- New named parameters · `prompt_cache_key`, `additional_headers_snapshot`

## Inspect both wheels

The comparison uses `fireworks_ai-1.2.10-py3-none-any.whl` and `fireworks_ai-1.2.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.10-py3-none-any.whl" "fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream"
python inspect_ai_wheel.py "fireworks_ai-1.2.11-py3-none-any.whl" "fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream"
```

[PyPI · 1.2.10 · 2026-08-30](https://pypi.org/project/fireworks-ai/1.2.10/#files) · [PyPI · 1.2.11 · 2026-08-31](https://pypi.org/project/fireworks-ai/1.2.11/#files)

## A regression check for your project

Take a working 1.2.10 call to `async_completions_stream` and repeat it on 1.2.11 with the same arguments. Then pass `prompt_cache_key` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.11.

[This month in AI](/ai/month/2026-08/)

## Reflections

`fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream` gained `prompt_cache_key` with a default in 1.2.11. I would first replay the call used in 1.2.10, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream`? What test would tell you whether it still controls `prompt_cache_key` after the move from 1.2.10 to 1.2.11?
