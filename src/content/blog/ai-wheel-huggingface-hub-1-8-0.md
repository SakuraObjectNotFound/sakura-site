---
title: "huggingface-hub 1.8.0 · HfApi.run_job adds the named parameter volumes"
description: "The call site hasn’t moved. The signature pulled up another chair. HfApi.run_job names volumes explicitly in huggingface-hub 1.8.0. The 1.7.2 signature leaves it off the list."
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/huggingface-hub/1.8.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "调用处还没动，形参表已经加了把椅子。HfApi.run_job 在 huggingface-hub 1.8.0 明列了 volumes，1.7.2 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.7.2 with 1.8.0

Compare the signature of `huggingface_hub.hf_api.HfApi.run_job` in 1.7.2 and 1.8.0. Start with the arguments your application passes by name.

- New named parameters · `volumes`

## Inspect both wheels

The comparison uses `huggingface_hub-1.7.2-py3-none-any.whl` and `huggingface_hub-1.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.7.2-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
python inspect_ai_wheel.py "huggingface_hub-1.8.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
```

[PyPI · 1.7.2 · 2026-03-20](https://pypi.org/project/huggingface-hub/1.7.2/#files) · [PyPI · 1.8.0 · 2026-03-25](https://pypi.org/project/huggingface-hub/1.8.0/#files)

## A regression check for your project

Take a working 1.7.2 call to `run_job` and repeat it on 1.8.0 with the same arguments. Then pass `volumes` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.8.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`huggingface_hub.hf_api.HfApi.run_job` gained `volumes` with a default in 1.8.0. I would first replay the call used in 1.7.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `run_job` use when you omit `volumes` in 1.8.0? Which observable result would you compare with 1.7.2?
