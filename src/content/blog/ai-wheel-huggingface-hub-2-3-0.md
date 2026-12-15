---
title: "huggingface-hub 2.3.0 · HfApi.accept_access_request adds the named parameter request_id"
description: "Compare HfApi.accept_access_request in huggingface-hub 2.2.0 and 2.3.0. The newer signature names request_id explicitly. Another named slot. Does your call actually need to fill it?"
pubDate: 2026-10-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-23", "source": "https://pypi.org/project/huggingface-hub/2.3.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "从 huggingface-hub 2.2.0 升到 2.3.0，request_id 出现在 HfApi.accept_access_request 的显式形参里。签名变长了一点，调用时要不要多写一项？"
updatedDate: 2026-12-12
---

## Comparing 2.2.0 with 2.3.0

Compare the signature of `huggingface_hub.hf_api.HfApi.accept_access_request` in 2.2.0 and 2.3.0. Start with the arguments your application passes by name.

- New named parameters · `request_id`
- Names formerly required in the definition · `user`

## Inspect both wheels

The comparison uses `huggingface_hub-2.2.0-py3-none-any.whl` and `huggingface_hub-2.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-2.2.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.accept_access_request"
python inspect_ai_wheel.py "huggingface_hub-2.3.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.accept_access_request"
```

[PyPI · 2.2.0 · 2026-10-08](https://pypi.org/project/huggingface-hub/2.2.0/#files) · [PyPI · 2.3.0 · 2026-10-23](https://pypi.org/project/huggingface-hub/2.3.0/#files)

## A regression check for your project

Take a working 2.2.0 call to `accept_access_request` and repeat it on 2.3.0 with the same arguments. Then pass `request_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.3.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`huggingface_hub.hf_api.HfApi.accept_access_request` still accepts `user` in 2.3.0, but callers can now omit it. I would replay the value used with 2.2.0 before dropping the argument to see what the default actually changes.

## A question to consider

What value does `accept_access_request` use when you omit `request_id` in 2.3.0? Which observable result would you compare with 2.2.0?
