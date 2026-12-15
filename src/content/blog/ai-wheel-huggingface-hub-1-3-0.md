---
title: "huggingface-hub 1.3.0 · HfApi.run_uv_job drops the named parameter _repo"
description: "A familiar face left the list. Do old calls still ask for it? From huggingface-hub 1.2.4 to 1.3.0, HfApi.run_uv_job drops _repo from its explicit parameter list."
pubDate: 2026-01-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-09", "source": "https://pypi.org/project/huggingface-hub/1.3.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "形参表里少了个熟人，旧调用还在点它的名吗？huggingface-hub 1.2.4 → 1.3.0，HfApi.run_uv_job 不再显式列出 _repo。"
updatedDate: 2026-12-12
---

## Comparing 1.2.4 with 1.3.0

Compare the signature of `huggingface_hub.hf_api.HfApi.run_uv_job` in 1.2.4 and 1.3.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `_repo`

## Inspect both wheels

The comparison uses `huggingface_hub-1.2.4-py3-none-any.whl` and `huggingface_hub-1.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.2.4-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_uv_job"
python inspect_ai_wheel.py "huggingface_hub-1.3.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_uv_job"
```

[PyPI · 1.2.4 · 2026-01-06](https://pypi.org/project/huggingface-hub/1.2.4/#files) · [PyPI · 1.3.0 · 2026-01-09](https://pypi.org/project/huggingface-hub/1.3.0/#files)

## A regression check for your project

Search your call sites for `_repo`. Trace one value through the wrapper down to `run_uv_job`. Test the call with the same input on 1.2.4 and 1.3.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

For `huggingface-hub 1.3.0`, I would search configuration dictionaries for `_repo`. The signature of `huggingface_hub.hf_api.HfApi.run_uv_job` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `_repo` go when you replay a call to `run_uv_job` against 1.3.0? Check the wrapper as well as the function signature.
