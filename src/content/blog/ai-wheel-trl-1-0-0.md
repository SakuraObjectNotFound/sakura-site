---
title: "trl 1.0.0 · VLLMClient.chat drops the named parameter truncate_prompt_tokens"
description: "Comparing the 0.29.1 and 1.0.0 Python distributions reveals a change to VLLMClient.chat. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-30", "source": "https://pypi.org/project/trl/1.0.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 0.29.1 和 1.0.0 两份 Python 发行文件，VLLMClient.chat 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.29.1 with 1.0.0

Compare the signature of `trl.generation.vllm_client.VLLMClient.chat` in 0.29.1 and 1.0.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `truncate_prompt_tokens`

## Inspect both wheels

The comparison uses `trl-0.29.1-py3-none-any.whl` and `trl-1.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-0.29.1-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
python inspect_ai_wheel.py "trl-1.0.0-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
```

[PyPI · 0.29.1 · 2026-03-20](https://pypi.org/project/trl/0.29.1/#files) · [PyPI · 1.0.0 · 2026-03-30](https://pypi.org/project/trl/1.0.0/#files)

## A regression check for your project

Search your call sites for `truncate_prompt_tokens`. Trace one value through the wrapper down to `chat`. Test the call with the same input on 0.29.1 and 1.0.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `truncate_prompt_tokens` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `truncate_prompt_tokens` go when you replay a call to `chat` against 1.0.0? Check the wrapper as well as the function signature.
