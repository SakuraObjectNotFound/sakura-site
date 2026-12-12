---
title: "openrouter 1.1.0 · BetaResponses.send 的新定义"
description: "逐项比对 openrouter 1.0.22 与 1.1.0 的 Python 源文件，本次记录定位到 BetaResponses.send。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-25", "source": "https://pypi.org/project/openrouter/1.1.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`openrouter.beta_responses.BetaResponses.send` 的定义出现于 1.1.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`http_referer`, `x_open_router_title`, `x_open_router_categories`, `x_open_router_metadata`, `background`, `cache_control`, `debug`, `frequency_penalty`, `image_config`, `include`, `input`, `instructions`, `max_output_tokens`, `max_tool_calls`, `metadata`, `modalities`, `model`, `models`, `parallel_tool_calls`, `plugins`, `presence_penalty`, `previous_response_id`, `prompt`, `prompt_cache_key`, `prompt_cache_options`, `provider`, `reasoning`, `safety_identifier`, `service_tier`, `session_id`, `stop_server_tools_when`, `stream`, `temperature`, `text`, `tool_choice`, `tools`, `top_k`, `top_logprobs`, `top_p`, `trace`, `truncation`, `user`, `retries`, `server_url`, `timeout_ms`, `http_headers`

## 如何复核

对照对象是 `openrouter-1.0.22-py3-none-any.whl` 与 `openrouter-1.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openrouter-1.0.22-py3-none-any.whl" "openrouter.beta_responses.BetaResponses.send"
python inspect_ai_wheel.py "openrouter-1.1.0-py3-none-any.whl" "openrouter.beta_responses.BetaResponses.send"
```

[PyPI · 1.0.22 · 2026-07-24](https://pypi.org/project/openrouter/1.0.22/#files) · [PyPI · 1.1.0 · 2026-07-25](https://pypi.org/project/openrouter/1.1.0/#files)

## 留给应用的一项回归练习

保留一个单轮请求和一个带前文的请求；对照输入字段、响应结构和消费端最终读到的值。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会先查应用里谁引用了 `send`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

如果单轮样例通过，带前文的请求还会经过哪一条不同的数据路径？
