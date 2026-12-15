---
title: "peft 0.20.0 · Embedding.update_layer adds the named parameter config"
description: "Another named slot. Does your call actually need to fill it? Embedding.update_layer names config explicitly in peft 0.20.0. The 0.19.1 signature leaves it off the list."
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://pypi.org/project/peft/0.20.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？Embedding.update_layer 在 peft 0.20.0 明列了 config，0.19.1 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.19.1 with 0.20.0

Compare the signature of `peft.tuners.oft.layer.Embedding.update_layer` in 0.19.1 and 0.20.0. Start with the arguments your application passes by name.

- New named parameters · `config`
- Names found only in the earlier definition · `oft_block_size`, `module_dropout`, `coft`, `eps`, `block_share`, `init_weights`, `use_cayley_neumann`, `num_cayley_neumann_terms`
- New names without a default · `config`
- Names formerly required in the definition · `oft_block_size`, `module_dropout`, `coft`, `eps`, `block_share`, `init_weights`, `use_cayley_neumann`, `num_cayley_neumann_terms`

## Inspect both wheels

The comparison uses `peft-0.19.1-py3-none-any.whl` and `peft-0.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "peft-0.19.1-py3-none-any.whl" "peft.tuners.oft.layer.Embedding.update_layer"
python inspect_ai_wheel.py "peft-0.20.0-py3-none-any.whl" "peft.tuners.oft.layer.Embedding.update_layer"
```

[PyPI · 0.19.1 · 2026-04-16](https://pypi.org/project/peft/0.19.1/#files) · [PyPI · 0.20.0 · 2026-07-28](https://pypi.org/project/peft/0.20.0/#files)

## A regression check for your project

Find a call to `update_layer` in your tests that worked with 0.19.1. Bind its arguments against the 0.20.0 signature. Record where `config` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

`peft.tuners.oft.layer.Embedding.update_layer` requires `config` in 0.20.0. The name `oft_block_size` from 0.19.1 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `peft.tuners.oft.layer.Embedding.update_layer`? What test would tell you whether it still controls `config` after the move from 0.19.1 to 0.20.0?
