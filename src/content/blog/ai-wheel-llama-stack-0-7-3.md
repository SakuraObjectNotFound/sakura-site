---
title: "llama-stack 0.7.3 · VectorIORouter.openai_attach_file_to_vector_store adds the named parameter request"
description: "Comparing the 0.4.7 and 0.7.3 Python distributions reveals a change to VectorIORouter.openai_attach_file_to_vector_store. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/llama-stack/0.7.3/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-stack 的 0.4.7 和 0.7.3 两份 Python 发行文件，VectorIORouter.openai_attach_file_to_vector_store 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.4.7 with 0.7.3

Compare the signature of `llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store` in 0.4.7 and 0.7.3. Start with the arguments your application passes by name.

- New named parameters · `request`
- Names found only in the earlier definition · `file_id`, `attributes`, `chunking_strategy`
- New names without a default · `request`
- Names formerly required in the definition · `file_id`

## Inspect both wheels

The comparison uses `llama_stack-0.4.7-py3-none-any.whl` and `llama_stack-0.7.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_stack-0.4.7-py3-none-any.whl" "llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store"
python inspect_ai_wheel.py "llama_stack-0.7.3-py3-none-any.whl" "llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store"
```

[PyPI · 0.4.7 · 2026-07-27](https://pypi.org/project/llama-stack/0.4.7/#files) · [PyPI · 0.7.3 · 2026-07-27](https://pypi.org/project/llama-stack/0.7.3/#files)

## A regression check for your project

Find a call to `openai_attach_file_to_vector_store` in your tests that worked with 0.4.7. Bind its arguments against the 0.7.3 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `request` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `request`? What should happen if it reaches `openai_attach_file_to_vector_store` without that value?
