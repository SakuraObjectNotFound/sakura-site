---
title: "jax 0.9.0 · collect_profile.main adds the named parameter known_args"
description: "Comparing the 0.8.2 and 0.9.0 Python distributions reveals a change to collect_profile.main. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-20", "source": "https://pypi.org/project/jax/0.9.0/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 jax 的 0.8.2 和 0.9.0 两份 Python 发行文件，collect_profile.main 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.8.2 with 0.9.0

Compare the signature of `jax.collect_profile.main` in 0.8.2 and 0.9.0. Start with the arguments your application passes by name.

- New named parameters · `known_args`, `unknown_flags`
- Names found only in the earlier definition · `args`
- New names without a default · `known_args`, `unknown_flags`
- Names formerly required in the definition · `args`

## Inspect both wheels

The comparison uses `jax-0.8.2-py3-none-any.whl` and `jax-0.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "jax-0.8.2-py3-none-any.whl" "jax.collect_profile.main"
python inspect_ai_wheel.py "jax-0.9.0-py3-none-any.whl" "jax.collect_profile.main"
```

[PyPI · 0.8.2 · 2025-12-18](https://pypi.org/project/jax/0.8.2/#files) · [PyPI · 0.9.0 · 2026-01-20](https://pypi.org/project/jax/0.9.0/#files)

## A regression check for your project

Find a call to `main` in your tests that worked with 0.8.2. Bind its arguments against the 0.9.0 signature. Record where `known_args` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `known_args` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `known_args`? What should happen if it reaches `main` without that value?
