---
title: "llama-index-llms-google-genai 0.9.3 · utils.create_file_part adds the named parameter display_name"
description: "Comparing the 0.9.2 and 0.9.3 Python distributions reveals a change to utils.create_file_part. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-13", "source": "https://pypi.org/project/llama-index-llms-google-genai/0.9.3/#files", "publisher": "llama-index-llms-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 llama-index-llms-google-genai 的 0.9.2 和 0.9.3 两份 Python 发行文件，utils.create_file_part 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.9.2 with 0.9.3

Compare the signature of `llama_index.llms.google_genai.utils.create_file_part` in 0.9.2 and 0.9.3. Start with the arguments your application passes by name.

- New named parameters · `display_name`

## Inspect both wheels

The comparison uses `llama_index_llms_google_genai-0.9.2-py3-none-any.whl` and `llama_index_llms_google_genai-0.9.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.9.2-py3-none-any.whl" "llama_index.llms.google_genai.utils.create_file_part"
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.9.3-py3-none-any.whl" "llama_index.llms.google_genai.utils.create_file_part"
```

[PyPI · 0.9.2 · 2026-04-28](https://pypi.org/project/llama-index-llms-google-genai/0.9.2/#files) · [PyPI · 0.9.3 · 2026-05-13](https://pypi.org/project/llama-index-llms-google-genai/0.9.3/#files)

## A regression check for your project

Take a working 0.9.2 call to `create_file_part` and repeat it on 0.9.3 with the same arguments. Then pass `display_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.9.3.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `display_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create_file_part` use when you omit `display_name` in 0.9.3? Which observable result would you compare with 0.9.2?
