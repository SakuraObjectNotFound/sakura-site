---
title: "langchain-text-splitters 1.1.3 · TokenTextSplitter.from_tiktoken_encoder appears in the wheel"
description: "A comparison of langchain-text-splitters 1.1.2 and 1.1.3 locates a change at TokenTextSplitter.from_tiktoken_encoder. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-10-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-02", "source": "https://pypi.org/project/langchain-text-splitters/1.1.3/#files", "publisher": "langchain-text-splitters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langchain-text-splitters 1.1.2 与 1.1.3 的 Python 源文件，本次记录定位到 TokenTextSplitter.from_tiktoken_encoder。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.1.2 with 1.1.3

The inspected source contains a definition for `langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder` in 1.1.3. The corresponding path in the other wheel has no matching definition.

Named parameters: `encoding_name`, `model_name`, `allowed_special`, `disallowed_special`

## Inspect both wheels

The comparison uses `langchain_text_splitters-1.1.2-py3-none-any.whl` and `langchain_text_splitters-1.1.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_text_splitters-1.1.2-py3-none-any.whl" "langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder"
python inspect_ai_wheel.py "langchain_text_splitters-1.1.3-py3-none-any.whl" "langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder"
```

[PyPI · 1.1.2 · 2026-04-16](https://pypi.org/project/langchain-text-splitters/1.1.2/#files) · [PyPI · 1.1.3 · 2026-10-02](https://pypi.org/project/langchain-text-splitters/1.1.3/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `from_tiktoken_encoder`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would look up references to `from_tiktoken_encoder` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.1.2 and 1.1.3, where should it check whether `from_tiktoken_encoder` is available?
