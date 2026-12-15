---
title: "mlx-lm 0.32.0 · generate.batch_generate adds the named parameter return_token_ids"
description: "Two wheels on the table. Who got the extra seat? Compare generate.batch_generate in mlx-lm 0.31.3 and 0.32.0. The newer signature names return_token_ids explicitly."
pubDate: 2026-10-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-01", "source": "https://pypi.org/project/mlx-lm/0.32.0/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "两份 wheel 摊在桌上，多出来的座位留给了谁？从 mlx-lm 0.31.3 升到 0.32.0，return_token_ids 出现在 generate.batch_generate 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.31.3 with 0.32.0

Compare the signature of `mlx_lm.generate.batch_generate` in 0.31.3 and 0.32.0. Start with the arguments your application passes by name.

- New named parameters · `return_token_ids`, `return_logprobs`

## Inspect both wheels

The comparison uses `mlx_lm-0.31.3-py3-none-any.whl` and `mlx_lm-0.32.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_lm-0.31.3-py3-none-any.whl" "mlx_lm.generate.batch_generate"
python inspect_ai_wheel.py "mlx_lm-0.32.0-py3-none-any.whl" "mlx_lm.generate.batch_generate"
```

[PyPI · 0.31.3 · 2026-04-22](https://pypi.org/project/mlx-lm/0.31.3/#files) · [PyPI · 0.32.0 · 2026-10-01](https://pypi.org/project/mlx-lm/0.32.0/#files)

## A regression check for your project

Take a working 0.31.3 call to `batch_generate` and repeat it on 0.32.0 with the same arguments. Then pass `return_token_ids` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.32.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`mlx_lm.generate.batch_generate` gained `return_token_ids` with a default in 0.32.0. I would first replay the call used in 0.31.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mlx_lm.generate.batch_generate`? What test would tell you whether it still controls `return_token_ids` after the move from 0.31.3 to 0.32.0?
