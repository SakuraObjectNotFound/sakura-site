---
title: "huggingface-hub 2.6.0 · HfApi.run_job adds the named parameter scheduling_timeout"
description: "huggingface-hub 2.6.0 adds scheduling_timeout to the named parameters of HfApi.run_job compared with 2.5.0. A quick code review puzzle. Which entry just got a name tag?"
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/huggingface-hub/2.6.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "huggingface-hub 2.5.0 → 2.6.0，HfApi.run_job 新增显式参数 scheduling_timeout。代码评审里的一道眼力题，哪一项刚有了名牌？"
updatedDate: 2026-12-12
---

## Comparing 2.5.0 with 2.6.0

Compare the signature of `huggingface_hub.hf_api.HfApi.run_job` in 2.5.0 and 2.6.0. Start with the arguments your application passes by name.

- New named parameters · `scheduling_timeout`

## Inspect both wheels

The comparison uses `huggingface_hub-2.5.0-py3-none-any.whl` and `huggingface_hub-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "huggingface_hub-2.5.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
python inspect_ai_wheel.py "huggingface_hub-2.6.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
```

[PyPI · 2.5.0 · 2026-11-26](https://pypi.org/project/huggingface-hub/2.5.0/#files) · [PyPI · 2.6.0 · 2026-12-04](https://pypi.org/project/huggingface-hub/2.6.0/#files)

## A regression check for your project

Take a working 2.5.0 call to `run_job` and repeat it on 2.6.0 with the same arguments. Then pass `scheduling_timeout` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`huggingface_hub.hf_api.HfApi.run_job` gained `scheduling_timeout` with a default in 2.6.0. I would first replay the call used in 2.5.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `run_job` use when you omit `scheduling_timeout` in 2.6.0? Which observable result would you compare with 2.5.0?
