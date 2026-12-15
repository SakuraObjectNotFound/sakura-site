---
title: "huggingface-hub 1.20.0 · HfApi.run_job adds the named parameter ssh"
description: "Compare HfApi.run_job in huggingface-hub 1.19.0 and 1.20.0. The newer signature names ssh explicitly. Two wheels on the table. Who got the extra seat?"
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://pypi.org/project/huggingface-hub/1.20.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "从 huggingface-hub 1.19.0 升到 1.20.0，ssh 出现在 HfApi.run_job 的显式形参里。两份 wheel 摊在桌上，多出来的座位留给了谁？"
updatedDate: 2026-12-12
---

## Comparing 1.19.0 with 1.20.0

Compare the signature of `huggingface_hub.hf_api.HfApi.run_job` in 1.19.0 and 1.20.0. Start with the arguments your application passes by name.

- New named parameters · `ssh`

## Inspect both wheels

The comparison uses `huggingface_hub-1.19.0-py3-none-any.whl` and `huggingface_hub-1.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.19.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
python inspect_ai_wheel.py "huggingface_hub-1.20.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
```

[PyPI · 1.19.0 · 2026-06-11](https://pypi.org/project/huggingface-hub/1.19.0/#files) · [PyPI · 1.20.0 · 2026-06-18](https://pypi.org/project/huggingface-hub/1.20.0/#files)

## A regression check for your project

Take a working 1.19.0 call to `run_job` and repeat it on 1.20.0 with the same arguments. Then pass `ssh` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.20.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

`huggingface_hub.hf_api.HfApi.run_job` gained `ssh` with a default in 1.20.0. I would first replay the call used in 1.19.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `run_job` use when you omit `ssh` in 1.20.0? Which observable result would you compare with 1.19.0?
