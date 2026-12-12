---
title: "atomic-agents 2.16.0 · message_payloads.write_messages appears in the wheel"
description: "A comparison of atomic-agents 2.15.0 and 2.16.0 locates a change at message_payloads.write_messages. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-11-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-14", "source": "https://pypi.org/project/atomic-agents/2.16.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 atomic-agents 2.15.0 与 2.16.0 的 Python 源文件，本次记录定位到 message_payloads.write_messages。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.15.0 with 2.16.0

The inspected source contains a definition for `atomic_agents.observability.message_payloads.write_messages` in 2.16.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `span`, `value`, `direction`, `config`

Parameters with no declared default include `span`, `value`, `direction`, `config`.

## Inspect both wheels

The comparison uses `atomic_agents-2.15.0-py3-none-any.whl` and `atomic_agents-2.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "atomic_agents-2.15.0-py3-none-any.whl" "atomic_agents.observability.message_payloads.write_messages"
python inspect_ai_wheel.py "atomic_agents-2.16.0-py3-none-any.whl" "atomic_agents.observability.message_payloads.write_messages"
```

[PyPI · 2.15.0 · 2026-10-21](https://pypi.org/project/atomic-agents/2.15.0/#files) · [PyPI · 2.16.0 · 2026-11-14](https://pypi.org/project/atomic-agents/2.16.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `write_messages`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would look up references to `write_messages` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.15.0 and 2.16.0, where should it check whether `write_messages` is available?
