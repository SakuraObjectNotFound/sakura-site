---
title: "huggingface-hub 2.0.0 · HfApi.list_models drops the named parameter model_name"
description: "The signature dropped a name. Did the wrapper get the memo? From huggingface-hub 1.33.0 to 2.0.0, HfApi.list_models drops model_name from its explicit parameter list."
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/huggingface-hub/2.0.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "签名划掉一个名字，包装层收到消息了吗？huggingface-hub 1.33.0 → 2.0.0，HfApi.list_models 不再显式列出 model_name。"
updatedDate: 2026-12-12
---

## Comparing 1.33.0 with 2.0.0

Compare the signature of `huggingface_hub.hf_api.HfApi.list_models` in 1.33.0 and 2.0.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `model_name`

## Inspect both wheels

The comparison uses `huggingface_hub-1.33.0-py3-none-any.whl` and `huggingface_hub-2.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.33.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_models"
python inspect_ai_wheel.py "huggingface_hub-2.0.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_models"
```

[PyPI · 1.33.0 · 2026-09-24](https://pypi.org/project/huggingface-hub/1.33.0/#files) · [PyPI · 2.0.0 · 2026-09-24](https://pypi.org/project/huggingface-hub/2.0.0/#files)

## A regression check for your project

Search your call sites for `model_name`. Trace one value through the wrapper down to `list_models`. Test the call with the same input on 1.33.0 and 2.0.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-09/)

## Reflections

For `huggingface-hub 2.0.0`, I would search configuration dictionaries for `model_name`. The signature of `huggingface_hub.hf_api.HfApi.list_models` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `model_name` go when you replay a call to `list_models` against 2.0.0? Check the wrapper as well as the function signature.
