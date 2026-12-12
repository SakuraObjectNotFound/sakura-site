---
title: "unsloth-zoo 2026.8.17 · preference.tokenize_preference_row adds the named parameter length_policy"
description: "Comparing the 2026.8.16 and 2026.8.17 Python distributions reveals a change to preference.tokenize_preference_row. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-01", "source": "https://pypi.org/project/unsloth-zoo/2026.8.17/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 的 2026.8.16 和 2026.8.17 两份 Python 发行文件，preference.tokenize_preference_row 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2026.8.16 with 2026.8.17

Compare the signature of `unsloth_zoo.mlx.preference.tokenize_preference_row` in 2026.8.16 and 2026.8.17. Start with the arguments your application passes by name.

- New named parameters · `length_policy`
- Names found only in the earlier definition · `max_seq_length`
- New names without a default · `length_policy`
- Names formerly required in the definition · `max_seq_length`

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.8.16-py3-none-any.whl` and `unsloth_zoo-2026.8.17-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.8.16-py3-none-any.whl" "unsloth_zoo.mlx.preference.tokenize_preference_row"
python inspect_ai_wheel.py "unsloth_zoo-2026.8.17-py3-none-any.whl" "unsloth_zoo.mlx.preference.tokenize_preference_row"
```

[PyPI · 2026.8.16 · 2026-08-27](https://pypi.org/project/unsloth-zoo/2026.8.16/#files) · [PyPI · 2026.8.17 · 2026-09-01](https://pypi.org/project/unsloth-zoo/2026.8.17/#files)

## A regression check for your project

Find a call to `tokenize_preference_row` in your tests that worked with 2026.8.16. Bind its arguments against the 2026.8.17 signature. Record where `length_policy` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `length_policy` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `length_policy`? What should happen if it reaches `tokenize_preference_row` without that value?
