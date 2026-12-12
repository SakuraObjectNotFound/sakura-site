---
title: "strands-agents 1.45.0 · ContextOffloader.retrieve_offloaded_content adds the named parameter pattern"
description: "Comparing the 1.44.0 and 1.45.0 Python distributions reveals a change to ContextOffloader.retrieve_offloaded_content. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/strands-agents/1.45.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 strands-agents 的 1.44.0 和 1.45.0 两份 Python 发行文件，ContextOffloader.retrieve_offloaded_content 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.44.0 with 1.45.0

Compare the signature of `strands.vended_plugins.context_offloader.plugin.ContextOffloader.retrieve_offloaded_content` in 1.44.0 and 1.45.0. Start with the arguments your application passes by name.

- New named parameters · `pattern`, `line_range`, `context_lines`

## Inspect both wheels

The comparison uses `strands_agents-1.44.0-py3-none-any.whl` and `strands_agents-1.45.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "strands_agents-1.44.0-py3-none-any.whl" "strands.vended_plugins.context_offloader.plugin.ContextOffloader.retrieve_offloaded_content"
python inspect_ai_wheel.py "strands_agents-1.45.0-py3-none-any.whl" "strands.vended_plugins.context_offloader.plugin.ContextOffloader.retrieve_offloaded_content"
```

[PyPI · 1.44.0 · 2026-06-16](https://pypi.org/project/strands-agents/1.44.0/#files) · [PyPI · 1.45.0 · 2026-06-25](https://pypi.org/project/strands-agents/1.45.0/#files)

## A regression check for your project

Take a working 1.44.0 call to `retrieve_offloaded_content` and repeat it on 1.45.0 with the same arguments. Then pass `pattern` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.45.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

`strands.vended_plugins.context_offloader.plugin.ContextOffloader.retrieve_offloaded_content` gained `pattern` with a default in 1.45.0. I would first replay the call used in 1.44.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `strands.vended_plugins.context_offloader.plugin.ContextOffloader.retrieve_offloaded_content`? What test would tell you whether it still controls `pattern` after the move from 1.44.0 to 1.45.0?
