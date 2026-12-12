---
title: "openai-agents 0.9.0 · tool.function_tool adds the named parameter timeout"
description: "Comparing the 0.8.4 and 0.9.0 Python distributions reveals a change to tool.function_tool. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-13", "source": "https://pypi.org/project/openai-agents/0.9.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.8.4 和 0.9.0 两份 Python 发行文件，tool.function_tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.8.4 with 0.9.0

Compare the signature of `agents.tool.function_tool` in 0.8.4 and 0.9.0. Start with the arguments your application passes by name.

- New named parameters · `timeout`, `timeout_behavior`, `timeout_error_function`

## Inspect both wheels

The comparison uses `openai_agents-0.8.4-py3-none-any.whl` and `openai_agents-0.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai_agents-0.8.4-py3-none-any.whl" "agents.tool.function_tool"
python inspect_ai_wheel.py "openai_agents-0.9.0-py3-none-any.whl" "agents.tool.function_tool"
```

[PyPI · 0.8.4 · 2026-02-11](https://pypi.org/project/openai-agents/0.8.4/#files) · [PyPI · 0.9.0 · 2026-02-13](https://pypi.org/project/openai-agents/0.9.0/#files)

## A regression check for your project

Take a working 0.8.4 call to `function_tool` and repeat it on 0.9.0 with the same arguments. Then pass `timeout` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.9.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`agents.tool.function_tool` gained `timeout` with a default in 0.9.0. I would first replay the call used in 0.8.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `agents.tool.function_tool`? What test would tell you whether it still controls `timeout` after the move from 0.8.4 to 0.9.0?
