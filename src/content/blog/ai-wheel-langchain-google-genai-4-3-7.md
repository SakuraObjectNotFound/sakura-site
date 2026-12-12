---
title: "langchain-google-genai 4.3.7 · ChatGoogleGenerativeAI.aclose appears in the wheel"
description: "A comparison of langchain-google-genai 4.3.6 and 4.3.7 locates a change at ChatGoogleGenerativeAI.aclose. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/langchain-google-genai/4.3.7/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langchain-google-genai 4.3.6 与 4.3.7 的 Python 源文件，本次记录定位到 ChatGoogleGenerativeAI.aclose。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 4.3.6 with 4.3.7

The inspected source contains a definition for `langchain_google_genai.chat_models.ChatGoogleGenerativeAI.aclose` in 4.3.7. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `langchain_google_genai-4.3.6-py3-none-any.whl` and `langchain_google_genai-4.3.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.3.6-py3-none-any.whl" "langchain_google_genai.chat_models.ChatGoogleGenerativeAI.aclose"
python inspect_ai_wheel.py "langchain_google_genai-4.3.7-py3-none-any.whl" "langchain_google_genai.chat_models.ChatGoogleGenerativeAI.aclose"
```

[PyPI · 4.3.6 · 2026-08-26](https://pypi.org/project/langchain-google-genai/4.3.6/#files) · [PyPI · 4.3.7 · 2026-08-27](https://pypi.org/project/langchain-google-genai/4.3.7/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `aclose`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would look up references to `aclose` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 4.3.6 and 4.3.7, where should it check whether `aclose` is available?
