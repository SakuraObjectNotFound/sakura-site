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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.2-py3-none-any.whl"
```

[PyPI · 0.3.1 · 2026-07-27](https://pypi.org/project/langchain-mcp-adapters/0.3.1/#files) · [PyPI · 0.3.2 · 2026-08-06](https://pypi.org/project/langchain-mcp-adapters/0.3.2/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would place the project lock entry for mcp beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `mcp`? What version would the resolver pick after the upgrade?
