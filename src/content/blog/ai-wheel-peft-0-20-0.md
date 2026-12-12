---
title: "peft 0.20.0 · Embedding.update_layer adds the named parameter config"
description: "Comparing the 0.19.1 and 0.20.0 Python distributions reveals a change to Embedding.update_layer. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://pypi.org/project/peft/0.20.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 peft 的 0.19.1 和 0.20.0 两份 Python 发行文件，Embedding.update_layer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "peft-0.19.1-py3-none-any.whl" "peft.tuners.oft.layer.Embedding.update_layer"
python inspect_ai_wheel.py "peft-0.20.0-py3-none-any.whl" "peft.tuners.oft.layer.Embedding.update_layer"
```

[PyPI · 0.19.1 · 2026-04-16](https://pypi.org/project/peft/0.19.1/#files) · [PyPI · 0.20.0 · 2026-07-28](https://pypi.org/project/peft/0.20.0/#files)

## A regression check for your project

Find a call to `update_layer` in your tests that worked with 0.19.1. Bind its arguments against the 0.20.0 signature. Record where `config` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `config` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `config`? What should happen if it reaches `update_layer` without that value?
