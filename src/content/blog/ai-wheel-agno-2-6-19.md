---
title: "agno 2.6.19 · router.agent_continue_response_streamer adds the named parameter input"
description: "Calling by name? Check your address book. Compare router.agent_continue_response_streamer in agno 2.6.18 and 2.6.19. The newer signature names input explicitly."
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://pypi.org/project/agno/2.6.19/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "按名字传参的朋友，请核对一下通讯录。从 agno 2.6.18 升到 2.6.19，input 出现在 router.agent_continue_response_streamer 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.6.18 with 2.6.19

Compare the signature of `agno.os.routers.agents.router.agent_continue_response_streamer` in 2.6.18 and 2.6.19. Start with the arguments your application passes by name.

- New named parameters · `input`, `continue_from`, `fork`, `regenerate`, `replace_original`, `additional_instructions`

## Inspect both wheels

The comparison uses `agno-2.6.18-py3-none-any.whl` and `agno-2.6.19-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "agno-2.6.18-py3-none-any.whl" "agno.os.routers.agents.router.agent_continue_response_streamer"
python inspect_ai_wheel.py "agno-2.6.19-py3-none-any.whl" "agno.os.routers.agents.router.agent_continue_response_streamer"
```

[PyPI · 2.6.18 · 2026-06-18](https://pypi.org/project/agno/2.6.18/#files) · [PyPI · 2.6.19 · 2026-06-23](https://pypi.org/project/agno/2.6.19/#files)

## A regression check for your project

Take a working 2.6.18 call to `agent_continue_response_streamer` and repeat it on 2.6.19 with the same arguments. Then pass `input` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.19.

[This month in AI](/ai/month/2026-06/)

## Reflections

`agno.os.routers.agents.router.agent_continue_response_streamer` gained `input` with a default in 2.6.19. I would first replay the call used in 2.6.18, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `agno.os.routers.agents.router.agent_continue_response_streamer`? What test would tell you whether it still controls `input` after the move from 2.6.18 to 2.6.19?
