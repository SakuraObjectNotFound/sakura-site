---
title: "llama-stack 0.5.3 · InferenceRouter.list_chat_completions adds the named parameter request"
description: "Comparing the 0.4.6 and 0.5.3 Python distributions reveals a change to InferenceRouter.list_chat_completions. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://pypi.org/project/llama-stack/0.5.3/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-stack 的 0.4.6 和 0.5.3 两份 Python 发行文件，InferenceRouter.list_chat_completions 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.4.6 with 0.5.3

Compare the signature of `llama_stack.core.routers.inference.InferenceRouter.list_chat_completions` in 0.4.6 and 0.5.3. Start with the arguments your application passes by name.

- New named parameters · `request`
- Names found only in the earlier definition · `after`, `limit`, `model`, `order`
- New names without a default · `request`

## Inspect both wheels

The comparison uses `llama_stack-0.4.6-py3-none-any.whl` and `llama_stack-0.5.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_stack-0.4.6-py3-none-any.whl" "llama_stack.core.routers.inference.InferenceRouter.list_chat_completions"
python inspect_ai_wheel.py "llama_stack-0.5.3-py3-none-any.whl" "llama_stack.core.routers.inference.InferenceRouter.list_chat_completions"
```

[PyPI · 0.4.6 · 2026-05-29](https://pypi.org/project/llama-stack/0.4.6/#files) · [PyPI · 0.5.3 · 2026-06-26](https://pypi.org/project/llama-stack/0.5.3/#files)

## A regression check for your project

Find a call to `list_chat_completions` in your tests that worked with 0.4.6. Bind its arguments against the 0.5.3 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-06/)

## Reflections

`llama_stack.core.routers.inference.InferenceRouter.list_chat_completions` requires `request` in 0.5.3. The name `after` from 0.4.6 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `llama_stack.core.routers.inference.InferenceRouter.list_chat_completions`? What test would tell you whether it still controls `request` after the move from 0.4.6 to 0.5.3?
