---
title: "mlx-vlm 0.4.1 · server.responses_endpoint adds the named parameter openai_request"
description: "A quick code review puzzle. Which entry just got a name tag? server.responses_endpoint names openai_request explicitly in mlx-vlm 0.4.1. The 0.4.0 signature leaves it off the list."
pubDate: 2026-03-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-21", "source": "https://pypi.org/project/mlx-vlm/0.4.1/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？server.responses_endpoint 在 mlx-vlm 0.4.1 明列了 openai_request，0.4.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.4.0 with 0.4.1

Compare the signature of `mlx_vlm.server.responses_endpoint` in 0.4.0 and 0.4.1. Start with the arguments your application passes by name.

- New named parameters · `openai_request`
- Names found only in the earlier definition · `request`
- New names without a default · `openai_request`
- Names formerly required in the definition · `request`

## Inspect both wheels

The comparison uses `mlx_vlm-0.4.0-py3-none-any.whl` and `mlx_vlm-0.4.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.4.0-py3-none-any.whl" "mlx_vlm.server.responses_endpoint"
python inspect_ai_wheel.py "mlx_vlm-0.4.1-py3-none-any.whl" "mlx_vlm.server.responses_endpoint"
```

[PyPI · 0.4.0 · 2026-03-07](https://pypi.org/project/mlx-vlm/0.4.0/#files) · [PyPI · 0.4.1 · 2026-03-21](https://pypi.org/project/mlx-vlm/0.4.1/#files)

## A regression check for your project

Find a call to `responses_endpoint` in your tests that worked with 0.4.0. Bind its arguments against the 0.4.1 signature. Record where `openai_request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-03/)

## Reflections

`mlx_vlm.server.responses_endpoint` requires `openai_request` in 0.4.1. The name `request` from 0.4.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `mlx_vlm.server.responses_endpoint`? What test would tell you whether it still controls `openai_request` after the move from 0.4.0 to 0.4.1?
