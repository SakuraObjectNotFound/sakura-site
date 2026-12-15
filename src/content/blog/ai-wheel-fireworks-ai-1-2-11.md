---
title: "fireworks-ai 1.2.11 · DeploymentSampler.async_completions_stream adds the named parameter prompt_cache_key"
description: "A new face on the parameter list. Can your wrapper pass it through? fireworks-ai 1.2.11 adds prompt_cache_key to the named parameters of DeploymentSampler.async_completions_stream compared with 1.2.10."
pubDate: 2026-09-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-31", "source": "https://pypi.org/project/fireworks-ai/1.2.11/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。fireworks-ai 1.2.10 → 1.2.11，DeploymentSampler.async_completions_stream 新增显式参数 prompt_cache_key。"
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
