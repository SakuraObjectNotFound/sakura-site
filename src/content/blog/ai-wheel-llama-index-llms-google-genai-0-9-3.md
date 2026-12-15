---
title: "llama-index-llms-google-genai 0.9.3 · utils.create_file_part adds the named parameter display_name"
description: "Another named slot. Does your call actually need to fill it? Compare utils.create_file_part in llama-index-llms-google-genai 0.9.2 and 0.9.3. The newer signature names display_name explicitly."
pubDate: 2026-05-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-13", "source": "https://pypi.org/project/llama-index-llms-google-genai/0.9.3/#files", "publisher": "llama-index-llms-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？从 llama-index-llms-google-genai 0.9.2 升到 0.9.3，display_name 出现在 utils.create_file_part 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.9.2 with 0.9.3

Compare the signature of `llama_index.llms.google_genai.utils.create_file_part` in 0.9.2 and 0.9.3. Start with the arguments your application passes by name.

- New named parameters · `display_name`

## Inspect both wheels

The comparison uses `llama_index_llms_google_genai-0.9.2-py3-none-any.whl` and `llama_index_llms_google_genai-0.9.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.9.2-py3-none-any.whl" "llama_index.llms.google_genai.utils.create_file_part"
python inspect_ai_wheel.py "llama_index_llms_google_genai-0.9.3-py3-none-any.whl" "llama_index.llms.google_genai.utils.create_file_part"
```

[PyPI · 0.9.2 · 2026-04-28](https://pypi.org/project/llama-index-llms-google-genai/0.9.2/#files) · [PyPI · 0.9.3 · 2026-05-13](https://pypi.org/project/llama-index-llms-google-genai/0.9.3/#files)

## A regression check for your project

Take a working 0.9.2 call to `create_file_part` and repeat it on 0.9.3 with the same arguments. Then pass `display_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.9.3.

[This month in AI](/ai/month/2026-05/)

## Reflections

`llama_index.llms.google_genai.utils.create_file_part` gained `display_name` with a default in 0.9.3. I would first replay the call used in 0.9.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create_file_part` use when you omit `display_name` in 0.9.3? Which observable result would you compare with 0.9.2?
