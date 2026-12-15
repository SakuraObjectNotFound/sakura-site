---
title: "langchain-anthropic 1.8.0 · AnthropicPauseTurnMiddleware.wrap_model_call appears in the wheel"
description: "An old map might leave this stop off the route. langchain-anthropic 1.8.0 defines AnthropicPauseTurnMiddleware.wrap_model_call. The same path in 1.7.13 has no matching definition."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/langchain-anthropic/1.8.0/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "拿旧版当地图，这一站可能找不到。langchain-anthropic 1.7.13 → 1.8.0，新版源码里找到了 AnthropicPauseTurnMiddleware.wrap_model_call，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.7.13 with 1.8.0

The inspected source contains a definition for `langchain_anthropic.middleware.pause_turn.AnthropicPauseTurnMiddleware.wrap_model_call` in 1.8.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `request`, `handler`

Parameters with no declared default include `request`, `handler`.

## Inspect both wheels

The comparison uses `langchain_anthropic-1.7.13-py3-none-any.whl` and `langchain_anthropic-1.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.7.13-py3-none-any.whl" "langchain_anthropic.middleware.pause_turn.AnthropicPauseTurnMiddleware.wrap_model_call"
python inspect_ai_wheel.py "langchain_anthropic-1.8.0-py3-none-any.whl" "langchain_anthropic.middleware.pause_turn.AnthropicPauseTurnMiddleware.wrap_model_call"
```

[PyPI · 1.7.13 · 2026-11-25](https://pypi.org/project/langchain-anthropic/1.7.13/#files) · [PyPI · 1.8.0 · 2026-12-03](https://pypi.org/project/langchain-anthropic/1.8.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `wrap_model_call`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

The 1.8.0 source contains a synchronous definition for `langchain_anthropic.middleware.pause_turn.AnthropicPauseTurnMiddleware.wrap_model_call`. The scan found none at that path in 1.7.13. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.7.13 and 1.8.0, where should it check whether `wrap_model_call` is available?
