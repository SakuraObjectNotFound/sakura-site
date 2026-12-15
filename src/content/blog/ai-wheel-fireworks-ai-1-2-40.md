---
title: "fireworks-ai 1.2.40 · FiretitanTrainingClient.optim_step adds the named parameter optim_params"
description: "The call site hasn’t moved. The signature pulled up another chair. fireworks-ai 1.2.40 adds optim_params to the named parameters of FiretitanTrainingClient.optim_step compared with 1.2.39."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/fireworks-ai/1.2.40/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "调用处还没动，形参表已经加了把椅子。fireworks-ai 1.2.39 → 1.2.40，FiretitanTrainingClient.optim_step 新增显式参数 optim_params。"
updatedDate: 2026-12-12
---

## Comparing 1.2.39 with 1.2.40

Compare the signature of `fireworks.training.sdk.client.FiretitanTrainingClient.optim_step` in 1.2.39 and 1.2.40. Start with the arguments your application passes by name.

- New named parameters · `optim_params`
- Names formerly required in the definition · `adam_params`

## Inspect both wheels

The comparison uses `fireworks_ai-1.2.39-py3-none-any.whl` and `fireworks_ai-1.2.40-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.39-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanTrainingClient.optim_step"
python inspect_ai_wheel.py "fireworks_ai-1.2.40-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanTrainingClient.optim_step"
```

[PyPI · 1.2.39 · 2026-11-26](https://pypi.org/project/fireworks-ai/1.2.39/#files) · [PyPI · 1.2.40 · 2026-11-30](https://pypi.org/project/fireworks-ai/1.2.40/#files)

## A regression check for your project

Take a working 1.2.39 call to `optim_step` and repeat it on 1.2.40 with the same arguments. Then pass `optim_params` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.40.

[This month in AI](/ai/month/2026-11/)

## Reflections

`fireworks.training.sdk.client.FiretitanTrainingClient.optim_step` still accepts `adam_params` in 1.2.40, but callers can now omit it. I would replay the value used with 1.2.39 before dropping the argument to see what the default actually changes.

## A question to consider

What value does `optim_step` use when you omit `optim_params` in 1.2.40? Which observable result would you compare with 1.2.39?
