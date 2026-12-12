---
title: "langchain-anthropic 1.8.0 · AnthropicPauseTurnMiddleware.wrap_model_call appears in the wheel"
description: "A comparison of langchain-anthropic 1.7.13 and 1.8.0 locates a change at AnthropicPauseTurnMiddleware.wrap_model_call. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/langchain-anthropic/1.8.0/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langchain-anthropic 1.7.13 与 1.8.0 的 Python 源文件，本次记录定位到 AnthropicPauseTurnMiddleware.wrap_model_call。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.7.13 with 1.8.0

The inspected source contains a definition for `langchain_anthropic.middleware.pause_turn.AnthropicPauseTurnMiddleware.wrap_model_call` in 1.8.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `request`, `handler`

Parameters with no declared default include `request`, `handler`.

## Inspect both wheels

The comparison uses `langchain_anthropic-1.7.13-py3-none-any.whl` and `langchain_anthropic-1.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.7.13-py3-none-any.whl" "langchain_anthropic.middleware.pause_turn.AnthropicPauseTurnMiddleware.wrap_model_call"
python inspect_ai_wheel.py "langchain_anthropic-1.8.0-py3-none-any.whl" "langchain_anthropic.middleware.pause_turn.AnthropicPauseTurnMiddleware.wrap_model_call"
```

[PyPI · 1.7.13 · 2026-11-25](https://pypi.org/project/langchain-anthropic/1.7.13/#files) · [PyPI · 1.8.0 · 2026-12-03](https://pypi.org/project/langchain-anthropic/1.8.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `wrap_model_call`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would look up references to `wrap_model_call` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.7.13 and 1.8.0, where should it check whether `wrap_model_call` is available?
