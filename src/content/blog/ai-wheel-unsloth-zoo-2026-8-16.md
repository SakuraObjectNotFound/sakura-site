---
title: "unsloth-zoo 2026.8.16 · utils.save_pretrained_gguf adds the named parameter token"
description: "Comparing the 2026.8.15 and 2026.8.16 Python distributions reveals a change to utils.save_pretrained_gguf. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/unsloth-zoo/2026.8.16/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 的 2026.8.15 和 2026.8.16 两份 Python 发行文件，utils.save_pretrained_gguf 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2026.8.15 with 2026.8.16

Compare the signature of `unsloth_zoo.mlx.utils.save_pretrained_gguf` in 2026.8.15 and 2026.8.16. Start with the arguments your application passes by name.

- New named parameters · `token`, `imatrix_file`

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.8.15-py3-none-any.whl` and `unsloth_zoo-2026.8.16-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.8.15-py3-none-any.whl" "unsloth_zoo.mlx.utils.save_pretrained_gguf"
python inspect_ai_wheel.py "unsloth_zoo-2026.8.16-py3-none-any.whl" "unsloth_zoo.mlx.utils.save_pretrained_gguf"
```

[PyPI · 2026.8.15 · 2026-08-25](https://pypi.org/project/unsloth-zoo/2026.8.15/#files) · [PyPI · 2026.8.16 · 2026-08-27](https://pypi.org/project/unsloth-zoo/2026.8.16/#files)

## A regression check for your project

Take a working 2026.8.15 call to `save_pretrained_gguf` and repeat it on 2026.8.16 with the same arguments. Then pass `token` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2026.8.16.

[This month in AI](/ai/month/2026-08/)

## Reflections

`unsloth_zoo.mlx.utils.save_pretrained_gguf` gained `token` with a default in 2026.8.16. I would first replay the call used in 2026.8.15, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `unsloth_zoo.mlx.utils.save_pretrained_gguf`? What test would tell you whether it still controls `token` after the move from 2026.8.15 to 2026.8.16?
