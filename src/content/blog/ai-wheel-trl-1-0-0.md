---
title: "trl 1.0.0 · VLLMClient.chat drops the named parameter truncate_prompt_tokens"
description: "Search for the old keyword to find callers using yesterday’s list. From trl 0.29.1 to 1.0.0, VLLMClient.chat drops truncate_prompt_tokens from its explicit parameter list."
pubDate: 2026-03-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-30", "source": "https://pypi.org/project/trl/1.0.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "搜一搜旧关键字，看看谁还拿着昨天的名单。trl 0.29.1 → 1.0.0，VLLMClient.chat 不再显式列出 truncate_prompt_tokens。"
updatedDate: 2026-12-12
---

## Comparing 0.29.1 with 1.0.0

Compare the signature of `trl.generation.vllm_client.VLLMClient.chat` in 0.29.1 and 1.0.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `truncate_prompt_tokens`

## Inspect both wheels

The comparison uses `trl-0.29.1-py3-none-any.whl` and `trl-1.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trl-0.29.1-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
python inspect_ai_wheel.py "trl-1.0.0-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
```

[PyPI · 0.29.1 · 2026-03-20](https://pypi.org/project/trl/0.29.1/#files) · [PyPI · 1.0.0 · 2026-03-30](https://pypi.org/project/trl/1.0.0/#files)

## A regression check for your project

Search your call sites for `truncate_prompt_tokens`. Trace one value through the wrapper down to `chat`. Test the call with the same input on 0.29.1 and 1.0.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-03/)

## Reflections

For `trl 1.0.0`, I would search configuration dictionaries for `truncate_prompt_tokens`. The signature of `trl.generation.vllm_client.VLLMClient.chat` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `truncate_prompt_tokens` go when you replay a call to `chat` against 1.0.0? Check the wrapper as well as the function signature.
