---
title: "huggingface-hub 1.4.0 · HfApi.list_models drops the named parameter language"
description: "Comparing the 0.36.1 and 1.4.0 Python distributions reveals a change to HfApi.list_models. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-04", "source": "https://pypi.org/project/huggingface-hub/1.4.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 huggingface-hub 的 0.36.1 和 1.4.0 两份 Python 发行文件，HfApi.list_models 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.36.1 with 1.4.0

Compare the signature of `huggingface_hub.hf_api.HfApi.list_models` in 0.36.1 and 1.4.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `language`, `library`, `tags`, `task`

## Inspect both wheels

The comparison uses `huggingface_hub-0.36.1-py3-none-any.whl` and `huggingface_hub-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "huggingface_hub-0.36.1-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_models"
python inspect_ai_wheel.py "huggingface_hub-1.4.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_models"
```

[PyPI · 0.36.1 · 2026-02-02](https://pypi.org/project/huggingface-hub/0.36.1/#files) · [PyPI · 1.4.0 · 2026-02-04](https://pypi.org/project/huggingface-hub/1.4.0/#files)

## A regression check for your project

Search your call sites for `language`. Trace one value through the wrapper down to `list_models`. Test the call with the same input on 0.36.1 and 1.4.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `language` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `language` go when you replay a call to `list_models` against 1.4.0? Check the wrapper as well as the function signature.
