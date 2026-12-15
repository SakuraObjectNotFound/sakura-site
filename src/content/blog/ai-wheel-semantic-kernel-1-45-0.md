---
title: "semantic-kernel 1.45.0 · CopilotStudioAgent.create_client drops the named parameter client_secret"
description: "From semantic-kernel 1.44.1 to 1.45.0, CopilotStudioAgent.create_client drops client_secret from its explicit parameter list. Search for the old keyword to find callers using yesterday’s list."
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/semantic-kernel/1.45.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "semantic-kernel 1.44.1 → 1.45.0，CopilotStudioAgent.create_client 不再显式列出 client_secret。搜一搜旧关键字，看看谁还拿着昨天的名单。"
updatedDate: 2026-12-12
---

## Comparing 1.44.1 with 1.45.0

Compare the signature of `semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client` in 1.44.1 and 1.45.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `client_secret`, `client_certificate`

## Inspect both wheels

The comparison uses `semantic_kernel-1.44.1-py3-none-any.whl` and `semantic_kernel-1.45.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.44.1-py3-none-any.whl" "semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client"
python inspect_ai_wheel.py "semantic_kernel-1.45.0-py3-none-any.whl" "semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client"
```

[PyPI · 1.44.1 · 2026-08-06](https://pypi.org/project/semantic-kernel/1.44.1/#files) · [PyPI · 1.45.0 · 2026-10-06](https://pypi.org/project/semantic-kernel/1.45.0/#files)

## A regression check for your project

Search your call sites for `client_secret`. Trace one value through the wrapper down to `create_client`. Test the call with the same input on 1.44.1 and 1.45.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-10/)

## Reflections

For `semantic-kernel 1.45.0`, I would search configuration dictionaries for `client_secret`. The signature of `semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client`? What test would tell you whether it still controls `client_secret` after the move from 1.44.1 to 1.45.0?
