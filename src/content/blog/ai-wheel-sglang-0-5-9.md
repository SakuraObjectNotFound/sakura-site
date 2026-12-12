---
title: "sglang 0.5.9 · Gemma3ForConditionalGeneration.prepare_attn_masks adds the named parameter forward_batch"
description: "Comparing the 0.5.8 and 0.5.9 Python distributions reveals a change to Gemma3ForConditionalGeneration.prepare_attn_masks. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-23", "source": "https://pypi.org/project/sglang/0.5.9/#files", "publisher": "sglang · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 sglang 的 0.5.8 和 0.5.9 两份 Python 发行文件，Gemma3ForConditionalGeneration.prepare_attn_masks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.5.8 with 0.5.9

Compare the signature of `sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks` in 0.5.8 and 0.5.9. Start with the arguments your application passes by name.

- New named parameters · `forward_batch`
- Names found only in the earlier definition · `positions`
- New names without a default · `forward_batch`
- Names formerly required in the definition · `positions`

## Inspect both wheels

The comparison uses `sglang-0.5.8-py3-none-any.whl` and `sglang-0.5.9-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sglang-0.5.8-py3-none-any.whl" "sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks"
python inspect_ai_wheel.py "sglang-0.5.9-py3-none-any.whl" "sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks"
```

[PyPI · 0.5.8 · 2026-01-23](https://pypi.org/project/sglang/0.5.8/#files) · [PyPI · 0.5.9 · 2026-02-23](https://pypi.org/project/sglang/0.5.9/#files)

## A regression check for your project

Find a call to `prepare_attn_masks` in your tests that worked with 0.5.8. Bind its arguments against the 0.5.9 signature. Record where `forward_batch` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-02/)

## Reflections

`sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks` requires `forward_batch` in 0.5.9. The name `positions` from 0.5.8 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks`? What test would tell you whether it still controls `forward_batch` after the move from 0.5.8 to 0.5.9?
