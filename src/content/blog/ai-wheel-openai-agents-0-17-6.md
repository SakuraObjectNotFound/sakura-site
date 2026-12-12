---
title: "openai-agents 0.17.6 · tool.function_tool adds the named parameter custom_data_extractor"
description: "Comparing the 0.17.5 and 0.17.6 Python distributions reveals a change to tool.function_tool. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-19", "source": "https://pypi.org/project/openai-agents/0.17.6/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.17.5 和 0.17.6 两份 Python 发行文件，tool.function_tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.17.5 with 0.17.6

Compare the signature of `agents.tool.function_tool` in 0.17.5 and 0.17.6. Start with the arguments your application passes by name.

- New named parameters · `custom_data_extractor`

## Inspect both wheels

The comparison uses `openai_agents-0.17.5-py3-none-any.whl` and `openai_agents-0.17.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai_agents-0.17.5-py3-none-any.whl" "agents.tool.function_tool"
python inspect_ai_wheel.py "openai_agents-0.17.6-py3-none-any.whl" "agents.tool.function_tool"
```

[PyPI · 0.17.5 · 2026-06-11](https://pypi.org/project/openai-agents/0.17.5/#files) · [PyPI · 0.17.6 · 2026-06-19](https://pypi.org/project/openai-agents/0.17.6/#files)

## A regression check for your project

Take a working 0.17.5 call to `function_tool` and repeat it on 0.17.6 with the same arguments. Then pass `custom_data_extractor` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.17.6.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `custom_data_extractor` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `function_tool` use when you omit `custom_data_extractor` in 0.17.6? Which observable result would you compare with 0.17.5?
