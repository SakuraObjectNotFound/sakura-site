---
title: "atomic-agents 2.15.0 · llm_attempt_spans.register_client appears in the wheel"
description: "A comparison of atomic-agents 2.14.0 and 2.15.0 locates a change at llm_attempt_spans.register_client. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/atomic-agents/2.15.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 atomic-agents 2.14.0 与 2.15.0 的 Python 源文件，本次记录定位到 llm_attempt_spans.register_client。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.14.0 with 2.15.0

The inspected source contains a definition for `atomic_agents.observability.llm_attempt_spans.register_client` in 2.15.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `client`

Parameters with no declared default include `client`.

## Inspect both wheels

The comparison uses `atomic_agents-2.14.0-py3-none-any.whl` and `atomic_agents-2.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "atomic_agents-2.14.0-py3-none-any.whl" "atomic_agents.observability.llm_attempt_spans.register_client"
python inspect_ai_wheel.py "atomic_agents-2.15.0-py3-none-any.whl" "atomic_agents.observability.llm_attempt_spans.register_client"
```

[PyPI · 2.14.0 · 2026-10-20](https://pypi.org/project/atomic-agents/2.14.0/#files) · [PyPI · 2.15.0 · 2026-10-21](https://pypi.org/project/atomic-agents/2.15.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `register_client`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-10/)

## Reflections

The 2.15.0 source contains a synchronous definition for `atomic_agents.observability.llm_attempt_spans.register_client`. The scan found none at that path in 2.14.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.14.0 and 2.15.0, where should it check whether `register_client` is available?
