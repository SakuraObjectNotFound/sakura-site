---
title: "strands-agents 1.45.0 · ContextOffloader.retrieve_offloaded_content adds the named parameter pattern"
description: "Another named slot. Does your call actually need to fill it? strands-agents 1.45.0 adds pattern to the named parameters of ContextOffloader.retrieve_offloaded_content compared with 1.44.0."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/strands-agents/1.45.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？strands-agents 1.44.0 → 1.45.0，ContextOffloader.retrieve_offloaded_content 新增显式参数 pattern。"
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
