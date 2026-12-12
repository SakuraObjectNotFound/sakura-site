---
title: "keras 3.14.1 · legacy_h5_format.save_optimizer_weights_to_hdf5_group adds the named parameter group"
description: "Comparing the 3.14.0 and 3.14.1 Python distributions reveals a change to legacy_h5_format.save_optimizer_weights_to_hdf5_group. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-07", "source": "https://pypi.org/project/keras/3.14.1/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 keras 的 3.14.0 和 3.14.1 两份 Python 发行文件，legacy_h5_format.save_optimizer_weights_to_hdf5_group 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.14.0 with 3.14.1

Compare the signature of `keras.src.legacy.saving.legacy_h5_format.save_optimizer_weights_to_hdf5_group` in 3.14.0 and 3.14.1. Start with the arguments your application passes by name.

- New named parameters · `group`
- Names found only in the earlier definition · `hdf5_group`
- New names without a default · `group`
- Names formerly required in the definition · `hdf5_group`

## Inspect both wheels

The comparison uses `keras-3.14.0-py3-none-any.whl` and `keras-3.14.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras-3.14.0-py3-none-any.whl" "keras.src.legacy.saving.legacy_h5_format.save_optimizer_weights_to_hdf5_group"
python inspect_ai_wheel.py "keras-3.14.1-py3-none-any.whl" "keras.src.legacy.saving.legacy_h5_format.save_optimizer_weights_to_hdf5_group"
```

[PyPI · 3.14.0 · 2026-04-03](https://pypi.org/project/keras/3.14.0/#files) · [PyPI · 3.14.1 · 2026-05-07](https://pypi.org/project/keras/3.14.1/#files)

## A regression check for your project

Find a call to `save_optimizer_weights_to_hdf5_group` in your tests that worked with 3.14.0. Bind its arguments against the 3.14.1 signature. Record where `group` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `group` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `group`? What should happen if it reaches `save_optimizer_weights_to_hdf5_group` without that value?
