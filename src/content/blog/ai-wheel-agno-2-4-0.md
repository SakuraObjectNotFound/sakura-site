---
title: "agno 2.4.0 · Mem0Tools.search_memory adds the named parameter run_context"
description: "Comparing the 2.3.26 and 2.4.0 Python distributions reveals a change to Mem0Tools.search_memory. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-19", "source": "https://pypi.org/project/agno/2.4.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 2.3.26 和 2.4.0 两份 Python 发行文件，Mem0Tools.search_memory 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.3.26 with 2.4.0

Compare the signature of `agno.tools.mem0.Mem0Tools.search_memory` in 2.3.26 and 2.4.0. Start with the arguments your application passes by name.

- New named parameters · `run_context`
- Names found only in the earlier definition · `session_state`
- New names without a default · `run_context`
- Names formerly required in the definition · `session_state`

## Inspect both wheels

The comparison uses `agno-2.3.26-py3-none-any.whl` and `agno-2.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "agno-2.3.26-py3-none-any.whl" "agno.tools.mem0.Mem0Tools.search_memory"
python inspect_ai_wheel.py "agno-2.4.0-py3-none-any.whl" "agno.tools.mem0.Mem0Tools.search_memory"
```

[PyPI · 2.3.26 · 2026-01-13](https://pypi.org/project/agno/2.3.26/#files) · [PyPI · 2.4.0 · 2026-01-19](https://pypi.org/project/agno/2.4.0/#files)

## A regression check for your project

Find a call to `search_memory` in your tests that worked with 2.3.26. Bind its arguments against the 2.4.0 signature. Record where `run_context` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

`agno.tools.mem0.Mem0Tools.search_memory` requires `run_context` in 2.4.0. The name `session_state` from 2.3.26 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `agno.tools.mem0.Mem0Tools.search_memory`? What test would tell you whether it still controls `run_context` after the move from 2.3.26 to 2.4.0?
