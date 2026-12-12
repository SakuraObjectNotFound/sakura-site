---
title: "llama-index-llms-openai 0.7.9 · utils.get_openai_reasoning_content appears in the wheel"
description: "A comparison of llama-index-llms-openai 0.7.8 and 0.7.9 locates a change at utils.get_openai_reasoning_content. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-29", "source": "https://pypi.org/project/llama-index-llms-openai/0.7.9/#files", "publisher": "llama-index-llms-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 llama-index-llms-openai 0.7.8 与 0.7.9 的 Python 源文件，本次记录定位到 utils.get_openai_reasoning_content。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `llama_index.llms.openai.utils.get_openai_reasoning_content` in 0.7.9. The corresponding path in the other wheel has no matching definition.

Named parameters: `message`

Parameters with no declared default include `message`.

## How to check the evidence

The comparison uses `llama_index_llms_openai-0.7.8-py3-none-any.whl` and `llama_index_llms_openai-0.7.9-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_index_llms_openai-0.7.8-py3-none-any.whl" "llama_index.llms.openai.utils.get_openai_reasoning_content"
python inspect_ai_wheel.py "llama_index_llms_openai-0.7.9-py3-none-any.whl" "llama_index.llms.openai.utils.get_openai_reasoning_content"
```

[PyPI · 0.7.8 · 2026-05-08](https://pypi.org/project/llama-index-llms-openai/0.7.8/#files) · [PyPI · 0.7.9 · 2026-05-29](https://pypi.org/project/llama-index-llms-openai/0.7.9/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `get_openai_reasoning_content` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to utils.get_openai_reasoning_content before release?
