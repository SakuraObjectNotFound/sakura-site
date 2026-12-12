---
title: "jax 0.9.1 · collect_profile.collect_profile adds the named parameter xprof_options"
description: "Comparing the 0.8.3 and 0.9.1 Python distributions reveals a change to collect_profile.collect_profile. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-02", "source": "https://pypi.org/project/jax/0.9.1/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 jax 的 0.8.3 和 0.9.1 两份 Python 发行文件，collect_profile.collect_profile 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.8.3 with 0.9.1

Compare the signature of `jax.collect_profile.collect_profile` in 0.8.3 and 0.9.1. Start with the arguments your application passes by name.

- New named parameters · `xprof_options`
- Names found only in the earlier definition · `host_tracer_level`, `device_tracer_level`, `python_tracer_level`
- Names formerly required in the definition · `host_tracer_level`, `device_tracer_level`, `python_tracer_level`

## Inspect both wheels

The comparison uses `jax-0.8.3-py3-none-any.whl` and `jax-0.9.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "jax-0.8.3-py3-none-any.whl" "jax.collect_profile.collect_profile"
python inspect_ai_wheel.py "jax-0.9.1-py3-none-any.whl" "jax.collect_profile.collect_profile"
```

[PyPI · 0.8.3 · 2026-01-29](https://pypi.org/project/jax/0.8.3/#files) · [PyPI · 0.9.1 · 2026-03-02](https://pypi.org/project/jax/0.9.1/#files)

## A regression check for your project

Search your call sites for `host_tracer_level`. Trace one value through the wrapper down to `collect_profile`. Test the call with the same input on 0.8.3 and 0.9.1, and check where each version consumes that value.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `xprof_options` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `host_tracer_level` go when you replay a call to `collect_profile` against 0.9.1? Check the wrapper as well as the function signature.
