---
title: "huggingface-hub 1.16.0 · HfApi.fetch_job_logs adds the named parameter tail"
description: "Compare HfApi.fetch_job_logs in huggingface-hub 1.15.0 and 1.16.0. The newer signature names tail explicitly. Another named slot. Does your call actually need to fill it?"
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://pypi.org/project/huggingface-hub/1.16.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "从 huggingface-hub 1.15.0 升到 1.16.0，tail 出现在 HfApi.fetch_job_logs 的显式形参里。签名变长了一点，调用时要不要多写一项？"
updatedDate: 2026-12-12
---

## Comparing 1.15.0 with 1.16.0

Compare the signature of `huggingface_hub.hf_api.HfApi.fetch_job_logs` in 1.15.0 and 1.16.0. Start with the arguments your application passes by name.

- New named parameters · `tail`

## Inspect both wheels

The comparison uses `huggingface_hub-1.15.0-py3-none-any.whl` and `huggingface_hub-1.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.15.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.fetch_job_logs"
python inspect_ai_wheel.py "huggingface_hub-1.16.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.fetch_job_logs"
```

[PyPI · 1.15.0 · 2026-05-15](https://pypi.org/project/huggingface-hub/1.15.0/#files) · [PyPI · 1.16.0 · 2026-05-21](https://pypi.org/project/huggingface-hub/1.16.0/#files)

## A regression check for your project

Take a working 1.15.0 call to `fetch_job_logs` and repeat it on 1.16.0 with the same arguments. Then pass `tail` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.16.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`huggingface_hub.hf_api.HfApi.fetch_job_logs` gained `tail` with a default in 1.16.0. I would first replay the call used in 1.15.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `fetch_job_logs` use when you omit `tail` in 1.16.0? Which observable result would you compare with 1.15.0?
