---
title: "mlflow-skinny 3.18.0 · mcp_server_api.search_mcp_servers adds the named parameter request"
description: "Comparing the 3.17.2 and 3.18.0 Python distributions reveals a change to mcp_server_api.search_mcp_servers. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-03", "source": "https://pypi.org/project/mlflow-skinny/3.18.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 3.17.2 和 3.18.0 两份 Python 发行文件，mcp_server_api.search_mcp_servers 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.17.2 with 3.18.0

Compare the signature of `mlflow.server.mcp_server_api.search_mcp_servers` in 3.17.2 and 3.18.0. Start with the arguments your application passes by name.

- New named parameters · `request`
- New names without a default · `request`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.17.2-py3-none-any.whl` and `mlflow_skinny-3.18.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.17.2-py3-none-any.whl" "mlflow.server.mcp_server_api.search_mcp_servers"
python inspect_ai_wheel.py "mlflow_skinny-3.18.0-py3-none-any.whl" "mlflow.server.mcp_server_api.search_mcp_servers"
```

[PyPI · 3.17.2 · 2026-10-21](https://pypi.org/project/mlflow-skinny/3.17.2/#files) · [PyPI · 3.18.0 · 2026-11-03](https://pypi.org/project/mlflow-skinny/3.18.0/#files)

## A regression check for your project

Find a call to `search_mcp_servers` in your tests that worked with 3.17.2. Bind its arguments against the 3.18.0 signature. Record where `request` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `request` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `request`? What should happen if it reaches `search_mcp_servers` without that value?
