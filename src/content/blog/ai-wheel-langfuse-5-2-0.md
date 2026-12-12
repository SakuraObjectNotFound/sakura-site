---
title: "langfuse 5.2.0 · LlmConnectionsClient.list_organization appears in the wheel"
description: "A comparison of langfuse 5.1.0 and 5.2.0 locates a change at LlmConnectionsClient.list_organization. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-11-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-05", "source": "https://pypi.org/project/langfuse/5.2.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 langfuse 5.1.0 与 5.2.0 的 Python 源文件，本次记录定位到 LlmConnectionsClient.list_organization。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 5.1.0 with 5.2.0

The inspected source contains a definition for `langfuse.api.llm_connections.client.LlmConnectionsClient.list_organization` in 5.2.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `page`, `limit`, `request_options`

## Inspect both wheels

The comparison uses `langfuse-5.1.0-py3-none-any.whl` and `langfuse-5.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langfuse-5.1.0-py3-none-any.whl" "langfuse.api.llm_connections.client.LlmConnectionsClient.list_organization"
python inspect_ai_wheel.py "langfuse-5.2.0-py3-none-any.whl" "langfuse.api.llm_connections.client.LlmConnectionsClient.list_organization"
```

[PyPI · 5.1.0 · 2026-10-30](https://pypi.org/project/langfuse/5.1.0/#files) · [PyPI · 5.2.0 · 2026-11-05](https://pypi.org/project/langfuse/5.2.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `list_organization`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would look up references to `list_organization` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 5.1.0 and 5.2.0, where should it check whether `list_organization` is available?
