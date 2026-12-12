---
title: "atomic-agents 2.10.0 · VideoURL.to_openai appears in the wheel"
description: "A comparison of atomic-agents 2.9.1 and 2.10.0 locates a change at VideoURL.to_openai. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-08-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-11", "source": "https://pypi.org/project/atomic-agents/2.10.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 atomic-agents 2.9.1 与 2.10.0 的 Python 源文件，本次记录定位到 VideoURL.to_openai。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.9.1 with 2.10.0

The inspected source contains a definition for `atomic_agents.base.multimodal.VideoURL.to_openai` in 2.10.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `atomic_agents-2.9.1-py3-none-any.whl` and `atomic_agents-2.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "atomic_agents-2.9.1-py3-none-any.whl" "atomic_agents.base.multimodal.VideoURL.to_openai"
python inspect_ai_wheel.py "atomic_agents-2.10.0-py3-none-any.whl" "atomic_agents.base.multimodal.VideoURL.to_openai"
```

[PyPI · 2.9.1 · 2026-07-13](https://pypi.org/project/atomic-agents/2.9.1/#files) · [PyPI · 2.10.0 · 2026-08-11](https://pypi.org/project/atomic-agents/2.10.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `to_openai`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would look up references to `to_openai` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.9.1 and 2.10.0, where should it check whether `to_openai` is available?
