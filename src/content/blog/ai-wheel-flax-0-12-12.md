---
title: "flax 0.12.12 · Module.sow adds the named parameter capture_noop"
description: "Comparing the 0.12.10 and 0.12.12 Python distributions reveals a change to Module.sow. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-27", "source": "https://pypi.org/project/flax/0.12.12/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 flax 的 0.12.10 和 0.12.12 两份 Python 发行文件，Module.sow 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.12.10 with 0.12.12

Compare the signature of `flax.nnx.module.Module.sow` in 0.12.10 and 0.12.12. Start with the arguments your application passes by name.

- New named parameters · `capture_noop`

## Inspect both wheels

The comparison uses `flax-0.12.10-py3-none-any.whl` and `flax-0.12.12-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "flax-0.12.10-py3-none-any.whl" "flax.nnx.module.Module.sow"
python inspect_ai_wheel.py "flax-0.12.12-py3-none-any.whl" "flax.nnx.module.Module.sow"
```

[PyPI · 0.12.10 · 2026-09-24](https://pypi.org/project/flax/0.12.10/#files) · [PyPI · 0.12.12 · 2026-10-27](https://pypi.org/project/flax/0.12.12/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `capture_noop` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `sow` use when you omit `capture_noop` in 0.12.12? Which observable result would you compare with 0.12.10?
