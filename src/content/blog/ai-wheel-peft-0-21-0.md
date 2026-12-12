---
title: "peft 0.21.0 · UniLoraLayer.update_layer adds the named parameter config"
description: "Comparing the 0.20.0 and 0.21.0 Python distributions reveals a change to UniLoraLayer.update_layer. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-15", "source": "https://pypi.org/project/peft/0.21.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 peft 的 0.20.0 和 0.21.0 两份 Python 发行文件，UniLoraLayer.update_layer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.20.0 with 0.21.0

Compare the signature of `peft.tuners.unilora.layer.UniLoraLayer.update_layer` in 0.20.0 and 0.21.0. Start with the arguments your application passes by name.

- New named parameters · `config`
- Names found only in the earlier definition · `r`, `theta_d_length`, `unilora_dropout`
- New names without a default · `config`
- Names formerly required in the definition · `r`, `theta_d_length`

## Inspect both wheels

The comparison uses `peft-0.20.0-py3-none-any.whl` and `peft-0.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "peft-0.20.0-py3-none-any.whl" "peft.tuners.unilora.layer.UniLoraLayer.update_layer"
python inspect_ai_wheel.py "peft-0.21.0-py3-none-any.whl" "peft.tuners.unilora.layer.UniLoraLayer.update_layer"
```

[PyPI · 0.20.0 · 2026-07-28](https://pypi.org/project/peft/0.20.0/#files) · [PyPI · 0.21.0 · 2026-09-15](https://pypi.org/project/peft/0.21.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

`peft.tuners.unilora.layer.UniLoraLayer.update_layer` requires `config` in 0.21.0. The name `r` from 0.20.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `peft.tuners.unilora.layer.UniLoraLayer.update_layer`? What test would tell you whether it still controls `config` after the move from 0.20.0 to 0.21.0?
