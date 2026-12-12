---
title: "langchain-openai 1.1.9 · BaseChatOpenAI.get_num_tokens_from_messages adds the named parameter allow_fetching_images"
description: "Comparing the 1.1.8 and 1.1.9 Python distributions reveals a change to BaseChatOpenAI.get_num_tokens_from_messages. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/langchain-openai/1.1.9/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-openai 的 1.1.8 和 1.1.9 两份 Python 发行文件，BaseChatOpenAI.get_num_tokens_from_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.1.8 with 1.1.9

Compare the signature of `langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages` in 1.1.8 and 1.1.9. Start with the arguments your application passes by name.

- New named parameters · `allow_fetching_images`

## Inspect both wheels

The comparison uses `langchain_openai-1.1.8-py3-none-any.whl` and `langchain_openai-1.1.9-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_openai-1.1.8-py3-none-any.whl" "langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages"
python inspect_ai_wheel.py "langchain_openai-1.1.9-py3-none-any.whl" "langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages"
```

[PyPI · 1.1.8 · 2026-02-09](https://pypi.org/project/langchain-openai/1.1.8/#files) · [PyPI · 1.1.9 · 2026-02-10](https://pypi.org/project/langchain-openai/1.1.9/#files)

## A regression check for your project

Take a working 1.1.8 call to `get_num_tokens_from_messages` and repeat it on 1.1.9 with the same arguments. Then pass `allow_fetching_images` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.1.9.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `allow_fetching_images` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_num_tokens_from_messages` use when you omit `allow_fetching_images` in 1.1.9? Which observable result would you compare with 1.1.8?
