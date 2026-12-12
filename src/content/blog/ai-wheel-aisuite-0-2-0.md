---
title: "aisuite 0.2.0 · Tools.execute_tool adds the named parameter tool_policy"
description: "Comparing the 0.1.14 and 0.2.0 Python distributions reveals a change to Tools.execute_tool. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/aisuite/0.2.0/#files", "publisher": "aisuite · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 aisuite 的 0.1.14 和 0.2.0 两份 Python 发行文件，Tools.execute_tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.1.14 with 0.2.0

Compare the signature of `aisuite.utils.tools.Tools.execute_tool` in 0.1.14 and 0.2.0. Start with the arguments your application passes by name.

- New named parameters · `tool_policy`, `tool_policy_context`

## Inspect both wheels

The comparison uses `aisuite-0.1.14-py3-none-any.whl` and `aisuite-0.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "aisuite-0.1.14-py3-none-any.whl" "aisuite.utils.tools.Tools.execute_tool"
python inspect_ai_wheel.py "aisuite-0.2.0-py3-none-any.whl" "aisuite.utils.tools.Tools.execute_tool"
```

[PyPI · 0.1.14 · 2025-11-25](https://pypi.org/project/aisuite/0.1.14/#files) · [PyPI · 0.2.0 · 2026-09-18](https://pypi.org/project/aisuite/0.2.0/#files)

## A regression check for your project

Take a working 0.1.14 call to `execute_tool` and repeat it on 0.2.0 with the same arguments. Then pass `tool_policy` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.2.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

`aisuite.utils.tools.Tools.execute_tool` gained `tool_policy` with a default in 0.2.0. I would first replay the call used in 0.1.14, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `aisuite.utils.tools.Tools.execute_tool`? What test would tell you whether it still controls `tool_policy` after the move from 0.1.14 to 0.2.0?
