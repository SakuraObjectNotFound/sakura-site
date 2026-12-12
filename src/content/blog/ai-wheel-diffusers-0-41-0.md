---
title: "diffusers 0.41.0 · model_loading_utils.load_state_dict drops the named parameter dduf_entries"
description: "Comparing the 0.40.0 and 0.41.0 Python distributions reveals a change to model_loading_utils.load_state_dict. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/diffusers/0.41.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 diffusers 的 0.40.0 和 0.41.0 两份 Python 发行文件，model_loading_utils.load_state_dict 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.40.0 with 0.41.0

Compare the signature of `diffusers.models.model_loading_utils.load_state_dict` in 0.40.0 and 0.41.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `dduf_entries`

## Inspect both wheels

The comparison uses `diffusers-0.40.0-py3-none-any.whl` and `diffusers-0.41.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "diffusers-0.40.0-py3-none-any.whl" "diffusers.models.model_loading_utils.load_state_dict"
python inspect_ai_wheel.py "diffusers-0.41.0-py3-none-any.whl" "diffusers.models.model_loading_utils.load_state_dict"
```

[PyPI · 0.40.0 · 2026-08-20](https://pypi.org/project/diffusers/0.40.0/#files) · [PyPI · 0.41.0 · 2026-10-06](https://pypi.org/project/diffusers/0.41.0/#files)

## A regression check for your project

Search your call sites for `dduf_entries`. Trace one value through the wrapper down to `load_state_dict`. Test the call with the same input on 0.40.0 and 0.41.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `dduf_entries` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `dduf_entries` go when you replay a call to `load_state_dict` against 0.41.0? Check the wrapper as well as the function signature.
