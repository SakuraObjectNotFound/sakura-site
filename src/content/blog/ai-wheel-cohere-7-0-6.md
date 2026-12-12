---
title: "cohere 7.0.6 · V2Client.prompt appears in the wheel"
description: "A comparison of cohere 7.0.5 and 7.0.6 locates a change at V2Client.prompt. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/cohere/7.0.6/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 cohere 7.0.5 与 7.0.6 的 Python 源文件，本次记录定位到 V2Client.prompt。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 7.0.5 with 7.0.6

The inspected source contains a definition for `cohere.v2.client.V2Client.prompt` in 7.0.6. The corresponding path in the other wheel has no matching definition.

Named parameters: `model`, `messages`, `stream`, `tools`, `strict_tools`, `documents`, `citation_options`, `response_format`, `safety_mode`, `max_tokens`, `stop_sequences`, `temperature`, `seed`, `frequency_penalty`, `presence_penalty`, `k`, `p`, `logprobs`, `tool_choice`, `thinking`, `priority`, `request_options`

Parameters with no declared default include `model`, `messages`.

## Inspect both wheels

The comparison uses `cohere-7.0.5-py3-none-any.whl` and `cohere-7.0.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "cohere-7.0.5-py3-none-any.whl" "cohere.v2.client.V2Client.prompt"
python inspect_ai_wheel.py "cohere-7.0.6-py3-none-any.whl" "cohere.v2.client.V2Client.prompt"
```

[PyPI · 7.0.5 · 2026-06-29](https://pypi.org/project/cohere/7.0.5/#files) · [PyPI · 7.0.6 · 2026-07-20](https://pypi.org/project/cohere/7.0.6/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `prompt`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

The 7.0.6 source contains a synchronous definition for `cohere.v2.client.V2Client.prompt`. The scan found none at that path in 7.0.5. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 7.0.5 and 7.0.6, where should it check whether `prompt` is available?
