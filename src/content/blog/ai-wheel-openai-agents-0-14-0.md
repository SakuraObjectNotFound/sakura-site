---
title: "openai-agents 0.14.0 · run_loop.get_new_response adds the named parameter bindings"
description: "Comparing the 0.13.6 and 0.14.0 Python distributions reveals a change to run_loop.get_new_response. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-15", "source": "https://pypi.org/project/openai-agents/0.14.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.13.6 和 0.14.0 两份 Python 发行文件，run_loop.get_new_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.13.6 with 0.14.0

Compare the signature of `agents.run_internal.run_loop.get_new_response` in 0.13.6 and 0.14.0. Start with the arguments your application passes by name.

- New named parameters · `bindings`, `prompt_cache_key_resolver`
- Names found only in the earlier definition · `agent`
- New names without a default · `bindings`
- Names formerly required in the definition · `agent`

## Inspect both wheels

The comparison uses `openai_agents-0.13.6-py3-none-any.whl` and `openai_agents-0.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai_agents-0.13.6-py3-none-any.whl" "agents.run_internal.run_loop.get_new_response"
python inspect_ai_wheel.py "openai_agents-0.14.0-py3-none-any.whl" "agents.run_internal.run_loop.get_new_response"
```

[PyPI · 0.13.6 · 2026-04-09](https://pypi.org/project/openai-agents/0.13.6/#files) · [PyPI · 0.14.0 · 2026-04-15](https://pypi.org/project/openai-agents/0.14.0/#files)

## A regression check for your project

Find a call to `get_new_response` in your tests that worked with 0.13.6. Bind its arguments against the 0.14.0 signature. Record where `bindings` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

`agents.run_internal.run_loop.get_new_response` requires `bindings` in 0.14.0. The name `agent` from 0.13.6 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `agents.run_internal.run_loop.get_new_response`? What test would tell you whether it still controls `bindings` after the move from 0.13.6 to 0.14.0?
