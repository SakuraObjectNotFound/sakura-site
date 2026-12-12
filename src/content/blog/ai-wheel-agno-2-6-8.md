---
title: "agno 2.6.8 · AntigravityTools.list_antigravity_agents appears in the wheel"
description: "A comparison of agno 2.6.7 and 2.6.8 locates a change at AntigravityTools.list_antigravity_agents. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://pypi.org/project/agno/2.6.8/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 agno 2.6.7 与 2.6.8 的 Python 源文件，本次记录定位到 AntigravityTools.list_antigravity_agents。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.6.7 with 2.6.8

The inspected source contains a definition for `agno.tools.antigravity.AntigravityTools.list_antigravity_agents` in 2.6.8. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `agno-2.6.7-py3-none-any.whl` and `agno-2.6.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-2.6.7-py3-none-any.whl" "agno.tools.antigravity.AntigravityTools.list_antigravity_agents"
python inspect_ai_wheel.py "agno-2.6.8-py3-none-any.whl" "agno.tools.antigravity.AntigravityTools.list_antigravity_agents"
```

[PyPI · 2.6.7 · 2026-05-15](https://pypi.org/project/agno/2.6.7/#files) · [PyPI · 2.6.8 · 2026-05-19](https://pypi.org/project/agno/2.6.8/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `list_antigravity_agents`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `list_antigravity_agents` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.6.7 and 2.6.8, where should it check whether `list_antigravity_agents` is available?
