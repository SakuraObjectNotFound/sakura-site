---
title: "mlx-vlm 0.3.10 · chat_ui.chat adds the named parameter top_p"
description: "A new face on the parameter list. Can your wrapper pass it through? Compare chat_ui.chat in mlx-vlm 0.3.9 and 0.3.10. The newer signature names top_p explicitly."
pubDate: 2026-01-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-28", "source": "https://pypi.org/project/mlx-vlm/0.3.10/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。从 mlx-vlm 0.3.9 升到 0.3.10，top_p 出现在 chat_ui.chat 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.3.9 with 0.3.10

Compare the signature of `mlx_vlm.chat_ui.chat` in 0.3.9 and 0.3.10. Start with the arguments your application passes by name.

- New named parameters · `top_p`, `repetition_penalty`, `system_prompt`
- New names without a default · `top_p`, `repetition_penalty`, `system_prompt`

## Inspect both wheels

The comparison uses `mlx_vlm-0.3.9-py3-none-any.whl` and `mlx_vlm-0.3.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.3.9-py3-none-any.whl" "mlx_vlm.chat_ui.chat"
python inspect_ai_wheel.py "mlx_vlm-0.3.10-py3-none-any.whl" "mlx_vlm.chat_ui.chat"
```

[PyPI · 0.3.9 · 2025-12-03](https://pypi.org/project/mlx-vlm/0.3.9/#files) · [PyPI · 0.3.10 · 2026-01-28](https://pypi.org/project/mlx-vlm/0.3.10/#files)

## A regression check for your project

Find a call to `chat` in your tests that worked with 0.3.9. Bind its arguments against the 0.3.10 signature. Record where `top_p` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would keep one call to `mlx_vlm.chat_ui.chat` that omits `top_p`. The 0.3.9 signature did not require it, but 0.3.10 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Which layer builds the arguments for `mlx_vlm.chat_ui.chat`? What test would tell you whether it still controls `top_p` after the move from 0.3.9 to 0.3.10?
