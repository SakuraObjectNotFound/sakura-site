---
title: "trl 0.29.0 · utils.generate_model_card adds the named parameter trackio_url"
description: "Comparing the 0.28.0 and 0.29.0 Python distributions reveals a change to utils.generate_model_card. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-25", "source": "https://pypi.org/project/trl/0.29.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 0.28.0 和 0.29.0 两份 Python 发行文件，utils.generate_model_card 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.28.0 with 0.29.0

Compare the signature of `trl.trainer.utils.generate_model_card` in 0.28.0 and 0.29.0. Start with the arguments your application passes by name.

- New named parameters · `trackio_url`
- New names without a default · `trackio_url`

## Inspect both wheels

The comparison uses `trl-0.28.0-py3-none-any.whl` and `trl-0.29.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-0.28.0-py3-none-any.whl" "trl.trainer.utils.generate_model_card"
python inspect_ai_wheel.py "trl-0.29.0-py3-none-any.whl" "trl.trainer.utils.generate_model_card"
```

[PyPI · 0.28.0 · 2026-02-10](https://pypi.org/project/trl/0.28.0/#files) · [PyPI · 0.29.0 · 2026-02-25](https://pypi.org/project/trl/0.29.0/#files)

## A regression check for your project

Find a call to `generate_model_card` in your tests that worked with 0.28.0. Bind its arguments against the 0.29.0 signature. Record where `trackio_url` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `trackio_url` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `trackio_url`? What should happen if it reaches `generate_model_card` without that value?
