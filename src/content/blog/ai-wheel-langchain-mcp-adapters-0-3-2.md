---
title: "langchain-mcp-adapters 0.3.2 · mcp in the dependency manifest"
description: "Compare the langchain-mcp-adapters manifests for 0.3.1 and 0.3.2 to see how mcp affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://pypi.org/project/langchain-mcp-adapters/0.3.2/#files", "publisher": "langchain-mcp-adapters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-mcp-adapters 0.3.1 与 0.3.2 的发行元数据，检查 mcp 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.3.1 with 0.3.2

Find `mcp` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.3.1 and 0.3.2. A dependency can also arrive through another package.

| Release | Declaration for mcp |
|---|---|
| 0.3.1 | `>=1.24.0` |
| 0.3.2 | `<2.0.0,>=1.24.0` |

## Inspect both wheels

The comparison uses `langchain_mcp_adapters-0.3.1-py3-none-any.whl` and `langchain_mcp_adapters-0.3.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.2-py3-none-any.whl"
```

[PyPI · 0.3.1 · 2026-07-27](https://pypi.org/project/langchain-mcp-adapters/0.3.1/#files) · [PyPI · 0.3.2 · 2026-08-06](https://pypi.org/project/langchain-mcp-adapters/0.3.2/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

Try `mcp 2.0.0` as a boundary case. It satisfies the specifier in `langchain-mcp-adapters 0.3.1` and falls outside the one in 0.3.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `mcp` used with `langchain-mcp-adapters 0.3.2` meet both `>=1.24.0` and `<2.0.0,>=1.24.0`? Which constraint could block a rollback?
