---
title: "llama-index-llms-google-genai 0.11.2 · utils.chat_message_to_gemini adds the named parameter tool_id_to_name"
description: "Comparing the 0.11.1 and 0.11.2 Python distributions reveals a change to utils.chat_message_to_gemini. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-11", "source": "https://pypi.org/project/llama-index-llms-google-genai/0.11.2/#files", "publisher": "llama-index-llms-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 llama-index-llms-google-genai 的 0.11.1 和 0.11.2 两份 Python 发行文件，utils.chat_message_to_gemini 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.11.1 with 0.11.2

Compare the signature of `llama_index.llms.google_genai.utils.chat_message_to_gemini` in 0.11.1 and 0.11.2. Start with the arguments your application passes by name.

- New named parameters · `tool_id_to_name`

## Inspect both wheels

The comparison uses `llama_index_llms_google_genai-0.11.1-py3-none-any.whl` and `llama_index_llms_google_genai-0.11.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.11.1-py3-none-any.whl" "llama_index.llms.google_genai.utils.chat_message_to_gemini"
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.11.2-py3-none-any.whl" "llama_index.llms.google_genai.utils.chat_message_to_gemini"
```

[PyPI · 0.11.1 · 2026-09-03](https://pypi.org/project/llama-index-llms-google-genai/0.11.1/#files) · [PyPI · 0.11.2 · 2026-09-11](https://pypi.org/project/llama-index-llms-google-genai/0.11.2/#files)

## A regression check for your project

Take a working 0.11.1 call to `chat_message_to_gemini` and repeat it on 0.11.2 with the same arguments. Then pass `tool_id_to_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.11.2.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `tool_id_to_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `chat_message_to_gemini` use when you omit `tool_id_to_name` in 0.11.2? Which observable result would you compare with 0.11.1?
