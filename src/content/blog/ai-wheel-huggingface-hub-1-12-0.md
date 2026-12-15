---
title: "huggingface-hub 1.12.0 · HfApi.list_buckets adds the named parameter search"
description: "Another named slot. Does your call actually need to fill it? Compare HfApi.list_buckets in huggingface-hub 1.11.0 and 1.12.0. The newer signature names search explicitly."
pubDate: 2026-04-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-24", "source": "https://pypi.org/project/huggingface-hub/1.12.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？从 huggingface-hub 1.11.0 升到 1.12.0，search 出现在 HfApi.list_buckets 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.11.0 with 1.12.0

Compare the signature of `huggingface_hub.hf_api.HfApi.list_buckets` in 1.11.0 and 1.12.0. Start with the arguments your application passes by name.

- New named parameters · `search`

## Inspect both wheels

The comparison uses `huggingface_hub-1.11.0-py3-none-any.whl` and `huggingface_hub-1.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.11.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_buckets"
python inspect_ai_wheel.py "huggingface_hub-1.12.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_buckets"
```

[PyPI · 1.11.0 · 2026-04-16](https://pypi.org/project/huggingface-hub/1.11.0/#files) · [PyPI · 1.12.0 · 2026-04-24](https://pypi.org/project/huggingface-hub/1.12.0/#files)

## A regression check for your project

Take a working 1.11.0 call to `list_buckets` and repeat it on 1.12.0 with the same arguments. Then pass `search` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.12.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

`huggingface_hub.hf_api.HfApi.list_buckets` gained `search` with a default in 1.12.0. I would first replay the call used in 1.11.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `list_buckets` use when you omit `search` in 1.12.0? Which observable result would you compare with 1.11.0?
