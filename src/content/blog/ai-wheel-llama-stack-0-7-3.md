---
title: "llama-stack 0.7.3 · VectorIORouter.openai_attach_file_to_vector_store adds the named parameter request"
description: "Pairing old code with new docs? Circle this name. VectorIORouter.openai_attach_file_to_vector_store names request explicitly in llama-stack 0.7.3. The 0.4.7 signature leaves it off the list."
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/llama-stack/0.7.3/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。VectorIORouter.openai_attach_file_to_vector_store 在 llama-stack 0.7.3 明列了 request，0.4.7 的签名没列这一项。"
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

```shell
python inspect_ai_wheel.py "llama_stack-0.4.7-py3-none-any.whl" "llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store"
python inspect_ai_wheel.py "llama_stack-0.7.3-py3-none-any.whl" "llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store"
```

[PyPI · 0.4.7 · 2026-07-27](https://pypi.org/project/llama-stack/0.4.7/#files) · [PyPI · 0.7.3 · 2026-07-27](https://pypi.org/project/llama-stack/0.7.3/#files)

## A regression check for your project

Find a call to `openai_attach_file_to_vector_store` in your tests that worked with 0.4.7. Bind its arguments against the 0.7.3 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

`llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store` requires `request` in 0.7.3. The name `file_id` from 0.4.7 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `llama_stack.core.routers.vector_io.VectorIORouter.openai_attach_file_to_vector_store`? What test would tell you whether it still controls `request` after the move from 0.4.7 to 0.7.3?
