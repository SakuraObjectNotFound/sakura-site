---
title: "langchain-mcp-adapters 0.3.0 · tools.load_mcp_tools adds the named parameter handle_tool_errors"
description: "tools.load_mcp_tools names handle_tool_errors explicitly in langchain-mcp-adapters 0.3.0. The 0.2.2 signature leaves it off the list. Two wheels on the table. Who got the extra seat?"
pubDate: 2026-06-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-10", "source": "https://pypi.org/project/langchain-mcp-adapters/0.3.0/#files", "publisher": "langchain-mcp-adapters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "tools.load_mcp_tools 在 langchain-mcp-adapters 0.3.0 明列了 handle_tool_errors，0.2.2 的签名没列这一项。两份 wheel 摊在桌上，多出来的座位留给了谁？"
updatedDate: 2026-12-12
---

## Comparing 0.2.2 with 0.3.0

Compare the signature of `langchain_mcp_adapters.tools.load_mcp_tools` in 0.2.2 and 0.3.0. Start with the arguments your application passes by name.

- New named parameters · `handle_tool_errors`

## Inspect both wheels

The comparison uses `langchain_mcp_adapters-0.2.2-py3-none-any.whl` and `langchain_mcp_adapters-0.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_mcp_adapters-0.2.2-py3-none-any.whl" "langchain_mcp_adapters.tools.load_mcp_tools"
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.0-py3-none-any.whl" "langchain_mcp_adapters.tools.load_mcp_tools"
```

[PyPI · 0.2.2 · 2026-03-16](https://pypi.org/project/langchain-mcp-adapters/0.2.2/#files) · [PyPI · 0.3.0 · 2026-06-10](https://pypi.org/project/langchain-mcp-adapters/0.3.0/#files)

## A regression check for your project

Take a working 0.2.2 call to `load_mcp_tools` and repeat it on 0.3.0 with the same arguments. Then pass `handle_tool_errors` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.3.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

`langchain_mcp_adapters.tools.load_mcp_tools` gained `handle_tool_errors` with a default in 0.3.0. I would first replay the call used in 0.2.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `load_mcp_tools` use when you omit `handle_tool_errors` in 0.3.0? Which observable result would you compare with 0.2.2?
