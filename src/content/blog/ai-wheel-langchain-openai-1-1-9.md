---
title: "langchain-openai 1.1.9 · BaseChatOpenAI.get_num_tokens_from_messages adds the named parameter allow_fetching_images"
description: "A new name in the signature. Check the small print before filling it in. BaseChatOpenAI.get_num_tokens_from_messages names allow_fetching_images explicitly in langchain-openai 1.1.9. The 1.1.8 signature leaves it off the list."
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/langchain-openai/1.1.9/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。BaseChatOpenAI.get_num_tokens_from_messages 在 langchain-openai 1.1.9 明列了 allow_fetching_images，1.1.8 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.1.8 with 1.1.9

Compare the signature of `langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages` in 1.1.8 and 1.1.9. Start with the arguments your application passes by name.

- New named parameters · `allow_fetching_images`

## Inspect both wheels

The comparison uses `langchain_openai-1.1.8-py3-none-any.whl` and `langchain_openai-1.1.9-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_openai-1.1.8-py3-none-any.whl" "langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages"
python inspect_ai_wheel.py "langchain_openai-1.1.9-py3-none-any.whl" "langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages"
```

[PyPI · 1.1.8 · 2026-02-09](https://pypi.org/project/langchain-openai/1.1.8/#files) · [PyPI · 1.1.9 · 2026-02-10](https://pypi.org/project/langchain-openai/1.1.9/#files)

## A regression check for your project

Take a working 1.1.8 call to `get_num_tokens_from_messages` and repeat it on 1.1.9 with the same arguments. Then pass `allow_fetching_images` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.1.9.

[This month in AI](/ai/month/2026-02/)

## Reflections

`langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages` gained `allow_fetching_images` with a default in 1.1.9. I would first replay the call used in 1.1.8, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `get_num_tokens_from_messages` use when you omit `allow_fetching_images` in 1.1.9? Which observable result would you compare with 1.1.8?
