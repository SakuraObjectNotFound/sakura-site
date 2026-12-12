---
title: "trl 1.19.0 · tree_gated_delta_rule.tree_chunk_gated_delta_rule adds the named parameter chunk"
description: "Comparing the 1.18.2 and 1.19.0 Python distributions reveals a change to tree_gated_delta_rule.tree_chunk_gated_delta_rule. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-25", "source": "https://pypi.org/project/trl/1.19.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 1.18.2 和 1.19.0 两份 Python 发行文件，tree_gated_delta_rule.tree_chunk_gated_delta_rule 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.18.2 with 1.19.0

Compare the signature of `trl.kernels.tree_gated_delta_rule.tree_chunk_gated_delta_rule` in 1.18.2 and 1.19.0. Start with the arguments your application passes by name.

- New named parameters · `chunk`, `query`, `key`, `value`
- Names found only in the earlier definition · `q`, `k`, `v`, `tree`
- New names without a default · `chunk`, `query`, `key`, `value`
- Names formerly required in the definition · `q`, `k`, `v`, `tree`, `use_qk_l2norm_in_kernel`

## Inspect both wheels

The comparison uses `trl-1.18.2-py3-none-any.whl` and `trl-1.19.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-1.18.2-py3-none-any.whl" "trl.kernels.tree_gated_delta_rule.tree_chunk_gated_delta_rule"
python inspect_ai_wheel.py "trl-1.19.0-py3-none-any.whl" "trl.kernels.tree_gated_delta_rule.tree_chunk_gated_delta_rule"
```

[PyPI · 1.18.2 · 2026-11-19](https://pypi.org/project/trl/1.18.2/#files) · [PyPI · 1.19.0 · 2026-11-25](https://pypi.org/project/trl/1.19.0/#files)

## A regression check for your project

Find a call to `tree_chunk_gated_delta_rule` in your tests that worked with 1.18.2. Bind its arguments against the 1.19.0 signature. Record where `chunk` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `chunk` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `chunk`? What should happen if it reaches `tree_chunk_gated_delta_rule` without that value?
