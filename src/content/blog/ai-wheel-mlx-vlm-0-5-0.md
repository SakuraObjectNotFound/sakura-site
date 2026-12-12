---
title: "mlx-vlm 0.5.0 · server.responses_endpoint adds the named parameter request"
description: "Comparing the 0.4.4 and 0.5.0 Python distributions reveals a change to server.responses_endpoint. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-06", "source": "https://pypi.org/project/mlx-vlm/0.5.0/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.4.4 和 0.5.0 两份 Python 发行文件，server.responses_endpoint 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.4.4 with 0.5.0

Compare the signature of `mlx_vlm.server.responses_endpoint` in 0.4.4 and 0.5.0. Start with the arguments your application passes by name.

- New named parameters · `request`
- Names found only in the earlier definition · `openai_request`
- New names without a default · `request`
- Names formerly required in the definition · `openai_request`

## Inspect both wheels

The comparison uses `mlx_vlm-0.4.4-py3-none-any.whl` and `mlx_vlm-0.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.4.4-py3-none-any.whl" "mlx_vlm.server.responses_endpoint"
python inspect_ai_wheel.py "mlx_vlm-0.5.0-py3-none-any.whl" "mlx_vlm.server.responses_endpoint"
```

[PyPI · 0.4.4 · 2026-04-04](https://pypi.org/project/mlx-vlm/0.4.4/#files) · [PyPI · 0.5.0 · 2026-05-06](https://pypi.org/project/mlx-vlm/0.5.0/#files)

## A regression check for your project

Find a call to `responses_endpoint` in your tests that worked with 0.4.4. Bind its arguments against the 0.5.0 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-05/)

## Reflections

`mlx_vlm.server.responses_endpoint` requires `request` in 0.5.0. The name `openai_request` from 0.4.4 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `mlx_vlm.server.responses_endpoint`? What test would tell you whether it still controls `request` after the move from 0.4.4 to 0.5.0?
