---
title: "agno 2.6.8 · AntigravityTools.list_antigravity_agents appears in the wheel"
description: "Check the address before putting this name on speed dial. agno 2.6.8 defines AntigravityTools.list_antigravity_agents. The same path in 2.6.7 has no matching definition."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://pypi.org/project/agno/2.6.8/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "先认门牌，再决定要不要把它写进调用代码。agno 2.6.7 → 2.6.8，新版源码里找到了 AntigravityTools.list_antigravity_agents，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 2.6.7 with 2.6.8

The inspected source contains a definition for `agno.tools.antigravity.AntigravityTools.list_antigravity_agents` in 2.6.8. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `agno-2.6.7-py3-none-any.whl` and `agno-2.6.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "agno-2.6.7-py3-none-any.whl" "agno.tools.antigravity.AntigravityTools.list_antigravity_agents"
python inspect_ai_wheel.py "agno-2.6.8-py3-none-any.whl" "agno.tools.antigravity.AntigravityTools.list_antigravity_agents"
```

[PyPI · 2.6.7 · 2026-05-15](https://pypi.org/project/agno/2.6.7/#files) · [PyPI · 2.6.8 · 2026-05-19](https://pypi.org/project/agno/2.6.8/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `list_antigravity_agents`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 2.6.8 source contains a synchronous definition for `agno.tools.antigravity.AntigravityTools.list_antigravity_agents`. The scan found none at that path in 2.6.7. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.6.7 and 2.6.8, where should it check whether `list_antigravity_agents` is available?
