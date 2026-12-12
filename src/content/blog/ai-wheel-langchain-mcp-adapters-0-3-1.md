---
title: "langchain-mcp-adapters 0.3.1 · server_info.load_mcp_server_info appears in the wheel"
description: "A comparison of langchain-mcp-adapters 0.3.0 and 0.3.1 locates a change at server_info.load_mcp_server_info. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/langchain-mcp-adapters/0.3.1/#files", "publisher": "langchain-mcp-adapters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langchain-mcp-adapters 0.3.0 与 0.3.1 的 Python 源文件，本次记录定位到 server_info.load_mcp_server_info。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.3.0 with 0.3.1

The inspected source contains a definition for `langchain_mcp_adapters.server_info.load_mcp_server_info` in 0.3.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `session`, `connection`, `callbacks`, `server_name`

Parameters with no declared default include `session`.

## Inspect both wheels

The comparison uses `langchain_mcp_adapters-0.3.0-py3-none-any.whl` and `langchain_mcp_adapters-0.3.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.0-py3-none-any.whl" "langchain_mcp_adapters.server_info.load_mcp_server_info"
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.1-py3-none-any.whl" "langchain_mcp_adapters.server_info.load_mcp_server_info"
```

[PyPI · 0.3.0 · 2026-06-10](https://pypi.org/project/langchain-mcp-adapters/0.3.0/#files) · [PyPI · 0.3.1 · 2026-07-27](https://pypi.org/project/langchain-mcp-adapters/0.3.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `load_mcp_server_info`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

The 0.3.1 source contains an async definition for `langchain_mcp_adapters.server_info.load_mcp_server_info`. The scan found none at that path in 0.3.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.3.0 and 0.3.1, where should it check whether `load_mcp_server_info` is available?
