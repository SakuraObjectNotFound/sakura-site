---
title: "atomic-agents 2.16.0 · message_payloads.write_messages appears in the wheel"
description: "atomic-agents 2.16.0 defines message_payloads.write_messages. The same path in 2.15.0 has no matching definition. Found the name. Now read the signatures on the guest book."
pubDate: 2026-11-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-14", "source": "https://pypi.org/project/atomic-agents/2.16.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "atomic-agents 2.15.0 → 2.16.0，新版源码里找到了 message_payloads.write_messages，旧包同一路径没有对应定义。名字找到了，接着看看签名里写了谁。"
updatedDate: 2026-12-12
---

## Comparing 2.15.0 with 2.16.0

The inspected source contains a definition for `atomic_agents.observability.message_payloads.write_messages` in 2.16.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `span`, `value`, `direction`, `config`

Parameters with no declared default include `span`, `value`, `direction`, `config`.

## Inspect both wheels

The comparison uses `atomic_agents-2.15.0-py3-none-any.whl` and `atomic_agents-2.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "atomic_agents-2.15.0-py3-none-any.whl" "atomic_agents.observability.message_payloads.write_messages"
python inspect_ai_wheel.py "atomic_agents-2.16.0-py3-none-any.whl" "atomic_agents.observability.message_payloads.write_messages"
```

[PyPI · 2.15.0 · 2026-10-21](https://pypi.org/project/atomic-agents/2.15.0/#files) · [PyPI · 2.16.0 · 2026-11-14](https://pypi.org/project/atomic-agents/2.16.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `write_messages`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-11/)

## Reflections

The 2.16.0 source contains a synchronous definition for `atomic_agents.observability.message_payloads.write_messages`. The scan found none at that path in 2.15.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.15.0 and 2.16.0, where should it check whether `write_messages` is available?
