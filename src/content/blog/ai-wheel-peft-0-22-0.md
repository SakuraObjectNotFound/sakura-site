---
title: "peft 0.22.0 · lorafa.create_lorafa_optimizer drops the named parameter r"
description: "Comparing the 0.21.3 and 0.22.0 Python distributions reveals a change to lorafa.create_lorafa_optimizer. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://pypi.org/project/peft/0.22.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 peft 的 0.21.3 和 0.22.0 两份 Python 发行文件，lorafa.create_lorafa_optimizer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.21.3 with 0.22.0

Compare the signature of `peft.optimizers.lorafa.create_lorafa_optimizer` in 0.21.3 and 0.22.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `r`, `lora_alpha`, `lr`, `weight_decay`, `use_rslora`
- Names formerly required in the definition · `r`, `lora_alpha`, `lr`

## Inspect both wheels

The comparison uses `peft-0.21.3-py3-none-any.whl` and `peft-0.22.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "peft-0.21.3-py3-none-any.whl" "peft.optimizers.lorafa.create_lorafa_optimizer"
python inspect_ai_wheel.py "peft-0.22.0-py3-none-any.whl" "peft.optimizers.lorafa.create_lorafa_optimizer"
```

[PyPI · 0.21.3 · 2026-11-13](https://pypi.org/project/peft/0.21.3/#files) · [PyPI · 0.22.0 · 2026-11-19](https://pypi.org/project/peft/0.22.0/#files)

## A regression check for your project

Search your call sites for `r`. Trace one value through the wrapper down to `create_lorafa_optimizer`. Test the call with the same input on 0.21.3 and 0.22.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-11/)

## Reflections

For `peft 0.22.0`, I would search configuration dictionaries for `r`. The signature of `peft.optimizers.lorafa.create_lorafa_optimizer` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `peft.optimizers.lorafa.create_lorafa_optimizer`? What test would tell you whether it still controls `r` after the move from 0.21.3 to 0.22.0?
