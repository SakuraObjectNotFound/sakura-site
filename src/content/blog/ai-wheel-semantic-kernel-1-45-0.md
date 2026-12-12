---
title: "semantic-kernel 1.45.0 · CopilotStudioAgent.create_client drops the named parameter client_secret"
description: "Comparing the 1.44.1 and 1.45.0 Python distributions reveals a change to CopilotStudioAgent.create_client. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/semantic-kernel/1.45.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 semantic-kernel 的 1.44.1 和 1.45.0 两份 Python 发行文件，CopilotStudioAgent.create_client 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.44.1 with 1.45.0

Compare the signature of `semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client` in 1.44.1 and 1.45.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `client_secret`, `client_certificate`

## Inspect both wheels

The comparison uses `semantic_kernel-1.44.1-py3-none-any.whl` and `semantic_kernel-1.45.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.44.1-py3-none-any.whl" "semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client"
python inspect_ai_wheel.py "semantic_kernel-1.45.0-py3-none-any.whl" "semantic_kernel.agents.copilot_studio.copilot_studio_agent.CopilotStudioAgent.create_client"
```

[PyPI · 1.44.1 · 2026-08-06](https://pypi.org/project/semantic-kernel/1.44.1/#files) · [PyPI · 1.45.0 · 2026-10-06](https://pypi.org/project/semantic-kernel/1.45.0/#files)

## A regression check for your project

Search your call sites for `client_secret`. Trace one value through the wrapper down to `create_client`. Test the call with the same input on 1.44.1 and 1.45.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `client_secret` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `client_secret` go when you replay a call to `create_client` against 1.45.0? Check the wrapper as well as the function signature.
