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

```shell
python inspect_ai_wheel.py "jax-0.8.3-py3-none-any.whl" "jax.collect_profile.collect_profile"
python inspect_ai_wheel.py "jax-0.9.1-py3-none-any.whl" "jax.collect_profile.collect_profile"
```

[PyPI · 0.8.3 · 2026-01-29](https://pypi.org/project/jax/0.8.3/#files) · [PyPI · 0.9.1 · 2026-03-02](https://pypi.org/project/jax/0.9.1/#files)

## A regression check for your project

Search your call sites for `host_tracer_level`. Trace one value through the wrapper down to `collect_profile`. Test the call with the same input on 0.8.3 and 0.9.1, and check where each version consumes that value.

[This month in AI](/ai/month/2026-03/)

## Reflections

For `jax 0.9.1`, I would search configuration dictionaries for `host_tracer_level`. The signature of `jax.collect_profile.collect_profile` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `jax.collect_profile.collect_profile`? What test would tell you whether it still controls `host_tracer_level` after the move from 0.8.3 to 0.9.1?
