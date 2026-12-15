---
title: "timm 1.0.32 · EMO.set_grad_checkpointing appears in the wheel"
description: "timm 1.0.32 defines EMO.set_grad_checkpointing. The same path in 1.0.31 has no matching definition. Spot the difference in two wheels. This time it’s a whole definition."
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://pypi.org/project/timm/1.0.32/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "timm 1.0.31 → 1.0.32，新版源码里找到了 EMO.set_grad_checkpointing，旧包同一路径没有对应定义。两份源码玩找不同，这回多了一整段定义。"
updatedDate: 2026-12-12
---

## Comparing 1.0.31 with 1.0.32

The inspected source contains a definition for `timm.models.emo.EMO.set_grad_checkpointing` in 1.0.32. The corresponding path in the other wheel has no matching definition.

Named parameters: `enable`

## Inspect both wheels

The comparison uses `timm-1.0.31-py3-none-any.whl` and `timm-1.0.32-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "timm-1.0.31-py3-none-any.whl" "timm.models.emo.EMO.set_grad_checkpointing"
python inspect_ai_wheel.py "timm-1.0.32-py3-none-any.whl" "timm.models.emo.EMO.set_grad_checkpointing"
```

[PyPI · 1.0.31 · 2026-11-03](https://pypi.org/project/timm/1.0.31/#files) · [PyPI · 1.0.32 · 2026-12-08](https://pypi.org/project/timm/1.0.32/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `set_grad_checkpointing`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

The 1.0.32 source contains a synchronous definition for `timm.models.emo.EMO.set_grad_checkpointing`. The scan found none at that path in 1.0.31. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.0.31 and 1.0.32, where should it check whether `set_grad_checkpointing` is available?
