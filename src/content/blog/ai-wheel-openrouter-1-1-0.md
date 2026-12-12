---
title: "openrouter 1.1.0 · BetaResponses.send appears in the wheel"
description: "A comparison of openrouter 1.0.22 and 1.1.0 locates a change at BetaResponses.send. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-25", "source": "https://pypi.org/project/openrouter/1.1.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 openrouter 1.0.22 与 1.1.0 的 Python 源文件，本次记录定位到 BetaResponses.send。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.0.22 with 1.1.0

The inspected source contains a definition for `openrouter.beta_responses.BetaResponses.send` in 1.1.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `http_referer`, `x_open_router_title`, `x_open_router_categories`, `x_open_router_metadata`, `background`, `cache_control`, `debug`, `frequency_penalty`, `image_config`, `include`, `input`, `instructions`, `max_output_tokens`, `max_tool_calls`, `metadata`, `modalities`, `model`, `models`, `parallel_tool_calls`, `plugins`, `presence_penalty`, `previous_response_id`, `prompt`, `prompt_cache_key`, `prompt_cache_options`, `provider`, `reasoning`, `safety_identifier`, `service_tier`, `session_id`, `stop_server_tools_when`, `stream`, `temperature`, `text`, `tool_choice`, `tools`, `top_k`, `top_logprobs`, `top_p`, `trace`, `truncation`, `user`, `retries`, `server_url`, `timeout_ms`, `http_headers`

## Inspect both wheels

The comparison uses `openrouter-1.0.22-py3-none-any.whl` and `openrouter-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openrouter-1.0.22-py3-none-any.whl" "openrouter.beta_responses.BetaResponses.send"
python inspect_ai_wheel.py "openrouter-1.1.0-py3-none-any.whl" "openrouter.beta_responses.BetaResponses.send"
```

[PyPI · 1.0.22 · 2026-07-24](https://pypi.org/project/openrouter/1.0.22/#files) · [PyPI · 1.1.0 · 2026-07-25](https://pypi.org/project/openrouter/1.1.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `send`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would look up references to `send` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.0.22 and 1.1.0, where should it check whether `send` is available?
