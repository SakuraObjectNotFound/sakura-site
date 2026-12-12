---
title: "openrouter 1.1.0 · BetaResponses.send 的新定义"
description: "逐项比对 openrouter 1.0.22 与 1.1.0 的 Python 源文件，本次记录定位到 BetaResponses.send。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-25", "source": "https://pypi.org/project/openrouter/1.1.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.22 到 1.1.0 的变化

在扫描到的源码中，`openrouter.beta_responses.BetaResponses.send` 的定义出现于 1.1.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`http_referer`, `x_open_router_title`, `x_open_router_categories`, `x_open_router_metadata`, `background`, `cache_control`, `debug`, `frequency_penalty`, `image_config`, `include`, `input`, `instructions`, `max_output_tokens`, `max_tool_calls`, `metadata`, `modalities`, `model`, `models`, `parallel_tool_calls`, `plugins`, `presence_penalty`, `previous_response_id`, `prompt`, `prompt_cache_key`, `prompt_cache_options`, `provider`, `reasoning`, `safety_identifier`, `service_tier`, `session_id`, `stop_server_tools_when`, `stream`, `temperature`, `text`, `tool_choice`, `tools`, `top_k`, `top_logprobs`, `top_p`, `trace`, `truncation`, `user`, `retries`, `server_url`, `timeout_ms`, `http_headers`

## 对照发行文件

对照对象是 `openrouter-1.0.22-py3-none-any.whl` 与 `openrouter-1.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openrouter-1.0.22-py3-none-any.whl" "openrouter.beta_responses.BetaResponses.send"
python inspect_ai_wheel.py "openrouter-1.1.0-py3-none-any.whl" "openrouter.beta_responses.BetaResponses.send"
```

[PyPI · 1.0.22 · 2026-07-24](https://pypi.org/project/openrouter/1.0.22/#files) · [PyPI · 1.1.0 · 2026-07-25](https://pypi.org/project/openrouter/1.1.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `send`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

在 1.1.0 的源码里，`openrouter.beta_responses.BetaResponses.send` 是同步定义。1.0.22 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.0.22 和 1.1.0，你会在哪一步检查 `send` 是否可用？
