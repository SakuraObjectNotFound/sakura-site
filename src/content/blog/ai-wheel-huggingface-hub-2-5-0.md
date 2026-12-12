---
title: "huggingface-hub 2.5.0 · HfApi.update_webhook now requires watched"
description: "Comparing the 2.4.0 and 2.5.0 Python distributions reveals a change to HfApi.update_webhook. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/huggingface-hub/2.5.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 huggingface-hub 的 2.4.0 和 2.5.0 两份 Python 发行文件，HfApi.update_webhook 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.4.0 with 2.5.0

Compare the signature of `huggingface_hub.hf_api.HfApi.update_webhook` in 2.4.0 and 2.5.0. Start with the arguments your application passes by name.

- New names without a default · `watched`, `domains`

## Inspect both wheels

The comparison uses `huggingface_hub-2.4.0-py3-none-any.whl` and `huggingface_hub-2.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "huggingface_hub-2.4.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_webhook"
python inspect_ai_wheel.py "huggingface_hub-2.5.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_webhook"
```

[PyPI · 2.4.0 · 2026-10-29](https://pypi.org/project/huggingface-hub/2.4.0/#files) · [PyPI · 2.5.0 · 2026-11-26](https://pypi.org/project/huggingface-hub/2.5.0/#files)

## A regression check for your project

Find a call to `update_webhook` in your tests that worked with 2.4.0. Bind its arguments against the 2.5.0 signature. Record where `watched` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `watched` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `watched`? What should happen if it reaches `update_webhook` without that value?
