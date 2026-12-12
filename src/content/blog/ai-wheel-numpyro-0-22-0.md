---
title: "numpyro 0.22.0 · HMC.postprocess_fn adds the named parameter model_args"
description: "Comparing the 0.21.0 and 0.22.0 Python distributions reveals a change to HMC.postprocess_fn. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/numpyro/0.22.0/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 numpyro 的 0.21.0 和 0.22.0 两份 Python 发行文件，HMC.postprocess_fn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.21.0 with 0.22.0

Compare the signature of `numpyro.infer.hmc.HMC.postprocess_fn` in 0.21.0 and 0.22.0. Start with the arguments your application passes by name.

- New named parameters · `model_args`, `model_kwargs`
- Names found only in the earlier definition · `args`, `kwargs`
- New names without a default · `model_args`, `model_kwargs`
- Names formerly required in the definition · `args`, `kwargs`

## Inspect both wheels

The comparison uses `numpyro-0.21.0-py3-none-any.whl` and `numpyro-0.22.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "numpyro-0.21.0-py3-none-any.whl" "numpyro.infer.hmc.HMC.postprocess_fn"
python inspect_ai_wheel.py "numpyro-0.22.0-py3-none-any.whl" "numpyro.infer.hmc.HMC.postprocess_fn"
```

[PyPI · 0.21.0 · 2026-05-02](https://pypi.org/project/numpyro/0.21.0/#files) · [PyPI · 0.22.0 · 2026-09-18](https://pypi.org/project/numpyro/0.22.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `model_args` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `model_args`? What should happen if it reaches `postprocess_fn` without that value?
