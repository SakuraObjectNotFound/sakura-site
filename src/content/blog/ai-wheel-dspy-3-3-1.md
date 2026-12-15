---
title: "dspy 3.3.1 · mcp.convert_mcp_tool adds the named parameter result_mode"
description: "A new name in the signature. Check the small print before filling it in. dspy 3.3.1 adds result_mode to the named parameters of mcp.convert_mcp_tool compared with 3.3.0."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://pypi.org/project/dspy/3.3.1/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。dspy 3.3.0 → 3.3.1，mcp.convert_mcp_tool 新增显式参数 result_mode。"
updatedDate: 2026-12-12
---

## Comparing 3.3.0 with 3.3.1

Compare the signature of `dspy.utils.mcp.convert_mcp_tool` in 3.3.0 and 3.3.1. Start with the arguments your application passes by name.

- New named parameters · `result_mode`

## Inspect both wheels

The comparison uses `dspy-3.3.0-py3-none-any.whl` and `dspy-3.3.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dspy-3.3.0-py3-none-any.whl" "dspy.utils.mcp.convert_mcp_tool"
python inspect_ai_wheel.py "dspy-3.3.1-py3-none-any.whl" "dspy.utils.mcp.convert_mcp_tool"
```

[PyPI · 3.3.0 · 2026-08-03](https://pypi.org/project/dspy/3.3.0/#files) · [PyPI · 3.3.1 · 2026-08-21](https://pypi.org/project/dspy/3.3.1/#files)

## A regression check for your project

Take a working 3.3.0 call to `convert_mcp_tool` and repeat it on 3.3.1 with the same arguments. Then pass `result_mode` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.3.1.

[This month in AI](/ai/month/2026-08/)

## Reflections

`dspy.utils.mcp.convert_mcp_tool` gained `result_mode` with a default in 3.3.1. I would first replay the call used in 3.3.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `convert_mcp_tool` use when you omit `result_mode` in 3.3.1? Which observable result would you compare with 3.3.0?
