---
title: "llama-index-workflows 2.13.0 · resource.ResourceConfig adds the named parameter label"
description: "resource.ResourceConfig names label explicitly in llama-index-workflows 2.13.0. The 2.12.2 signature leaves it off the list. Two wheels on the table. Who got the extra seat?"
pubDate: 2026-01-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-23", "source": "https://pypi.org/project/llama-index-workflows/2.13.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "resource.ResourceConfig 在 llama-index-workflows 2.13.0 明列了 label，2.12.2 的签名没列这一项。两份 wheel 摊在桌上，多出来的座位留给了谁？"
updatedDate: 2026-12-12
---

## Comparing 2.12.2 with 2.13.0

Compare the signature of `workflows.resource.ResourceConfig` in 2.12.2 and 2.13.0. Start with the arguments your application passes by name.

- New named parameters · `label`, `description`

## Inspect both wheels

The comparison uses `llama_index_workflows-2.12.2-py3-none-any.whl` and `llama_index_workflows-2.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.12.2-py3-none-any.whl" "workflows.resource.ResourceConfig"
python inspect_ai_wheel.py "llama_index_workflows-2.13.0-py3-none-any.whl" "workflows.resource.ResourceConfig"
```

[PyPI · 2.12.2 · 2026-01-15](https://pypi.org/project/llama-index-workflows/2.12.2/#files) · [PyPI · 2.13.0 · 2026-01-23](https://pypi.org/project/llama-index-workflows/2.13.0/#files)

## A regression check for your project

Take a working 2.12.2 call to `ResourceConfig` and repeat it on 2.13.0 with the same arguments. Then pass `label` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.13.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

`workflows.resource.ResourceConfig` gained `label` with a default in 2.13.0. I would first replay the call used in 2.12.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `workflows.resource.ResourceConfig`? What test would tell you whether it still controls `label` after the move from 2.12.2 to 2.13.0?
