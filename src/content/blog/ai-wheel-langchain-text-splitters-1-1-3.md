---
title: "langchain-text-splitters 1.1.3 · TokenTextSplitter.from_tiktoken_encoder appears in the wheel"
description: "Spot the difference in two wheels. This time it’s a whole definition. langchain-text-splitters 1.1.3 defines TokenTextSplitter.from_tiktoken_encoder. The same path in 1.1.2 has no matching definition."
pubDate: 2026-10-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-02", "source": "https://pypi.org/project/langchain-text-splitters/1.1.3/#files", "publisher": "langchain-text-splitters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "两份源码玩找不同，这回多了一整段定义。langchain-text-splitters 1.1.2 → 1.1.3，新版源码里找到了 TokenTextSplitter.from_tiktoken_encoder，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.1.2 with 1.1.3

The inspected source contains a definition for `langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder` in 1.1.3. The corresponding path in the other wheel has no matching definition.

Named parameters: `encoding_name`, `model_name`, `allowed_special`, `disallowed_special`

## Inspect both wheels

The comparison uses `langchain_text_splitters-1.1.2-py3-none-any.whl` and `langchain_text_splitters-1.1.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_text_splitters-1.1.2-py3-none-any.whl" "langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder"
python inspect_ai_wheel.py "langchain_text_splitters-1.1.3-py3-none-any.whl" "langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder"
```

[PyPI · 1.1.2 · 2026-04-16](https://pypi.org/project/langchain-text-splitters/1.1.2/#files) · [PyPI · 1.1.3 · 2026-10-02](https://pypi.org/project/langchain-text-splitters/1.1.3/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `from_tiktoken_encoder`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-10/)

## Reflections

The 1.1.3 source contains a synchronous definition for `langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder`. The scan found none at that path in 1.1.2. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.1.2 and 1.1.3, where should it check whether `from_tiktoken_encoder` is available?
