---
title: "unsloth-zoo 2026.11.13 · generate.prefill_image_prompt adds the named parameter progress"
description: "generate.prefill_image_prompt names progress explicitly in unsloth-zoo 2026.11.13. The 2026.11.12 signature leaves it off the list. Give that old call a checkup against the new parameter list."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/unsloth-zoo/2026.11.13/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "generate.prefill_image_prompt 在 unsloth-zoo 2026.11.13 明列了 progress，2026.11.12 的签名没列这一项。给旧调用做体检，先摸清新版的形参。"
updatedDate: 2026-12-12
---

## Comparing 2026.11.12 with 2026.11.13

Compare the signature of `unsloth_zoo.mlx.generate.prefill_image_prompt` in 2026.11.12 and 2026.11.13. Start with the arguments your application passes by name.

- New named parameters · `progress`

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.11.12-py3-none-any.whl` and `unsloth_zoo-2026.11.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.11.12-py3-none-any.whl" "unsloth_zoo.mlx.generate.prefill_image_prompt"
python inspect_ai_wheel.py "unsloth_zoo-2026.11.13-py3-none-any.whl" "unsloth_zoo.mlx.generate.prefill_image_prompt"
```

[PyPI · 2026.11.12 · 2026-11-25](https://pypi.org/project/unsloth-zoo/2026.11.12/#files) · [PyPI · 2026.11.13 · 2026-11-30](https://pypi.org/project/unsloth-zoo/2026.11.13/#files)

## A regression check for your project

Take a working 2026.11.12 call to `prefill_image_prompt` and repeat it on 2026.11.13 with the same arguments. Then pass `progress` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2026.11.13.

[This month in AI](/ai/month/2026-11/)

## Reflections

`unsloth_zoo.mlx.generate.prefill_image_prompt` gained `progress` with a default in 2026.11.13. I would first replay the call used in 2026.11.12, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `prefill_image_prompt` use when you omit `progress` in 2026.11.13? Which observable result would you compare with 2026.11.12?
