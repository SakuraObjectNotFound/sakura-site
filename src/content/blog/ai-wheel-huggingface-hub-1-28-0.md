---
title: "huggingface-hub 1.28.0 · HfApi.update_inference_endpoint adds the named parameter tensor_parallel_size"
description: "Wrote your own list of allowed arguments? Time to dust it off. HfApi.update_inference_endpoint names tensor_parallel_size explicitly in huggingface-hub 1.28.0. The 1.27.0 signature leaves it off the list."
pubDate: 2026-08-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-18", "source": "https://pypi.org/project/huggingface-hub/1.28.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "如果你手写过参数白名单，现在适合翻出来看看。HfApi.update_inference_endpoint 在 huggingface-hub 1.28.0 明列了 tensor_parallel_size，1.27.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.27.0 with 1.28.0

Compare the signature of `huggingface_hub.hf_api.HfApi.update_inference_endpoint` in 1.27.0 and 1.28.0. Start with the arguments your application passes by name.

- New named parameters · `tensor_parallel_size`, `data_parallel_size`

## Inspect both wheels

The comparison uses `huggingface_hub-1.27.0-py3-none-any.whl` and `huggingface_hub-1.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.27.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_inference_endpoint"
python inspect_ai_wheel.py "huggingface_hub-1.28.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_inference_endpoint"
```

[PyPI · 1.27.0 · 2026-08-07](https://pypi.org/project/huggingface-hub/1.27.0/#files) · [PyPI · 1.28.0 · 2026-08-18](https://pypi.org/project/huggingface-hub/1.28.0/#files)

## A regression check for your project

Take a working 1.27.0 call to `update_inference_endpoint` and repeat it on 1.28.0 with the same arguments. Then pass `tensor_parallel_size` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.28.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

`huggingface_hub.hf_api.HfApi.update_inference_endpoint` gained `tensor_parallel_size` with a default in 1.28.0. I would first replay the call used in 1.27.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `huggingface_hub.hf_api.HfApi.update_inference_endpoint`? What test would tell you whether it still controls `tensor_parallel_size` after the move from 1.27.0 to 1.28.0?
