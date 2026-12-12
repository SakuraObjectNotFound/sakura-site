---
title: "langchain-anthropic 1.3.2 · anthropic in the dependency manifest"
description: "Compare the langchain-anthropic manifests for 1.3.1 and 1.3.2 to see how anthropic affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/langchain-anthropic/1.3.2/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-anthropic 1.3.1 与 1.3.2 的发行元数据，检查 anthropic 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.3.1 with 1.3.2

Find `anthropic` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.3.1 and 1.3.2. A dependency can also arrive through another package.

| Release | Declaration for anthropic |
|---|---|
| 1.3.1 | `<1.0.0,>=0.75.0` |
| 1.3.2 | `<1.0.0,>=0.78.0` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.3.1-py3-none-any.whl` and `langchain_anthropic-1.3.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.3.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.3.2-py3-none-any.whl"
```

[PyPI · 1.3.1 · 2026-01-05](https://pypi.org/project/langchain-anthropic/1.3.1/#files) · [PyPI · 1.3.2 · 2026-02-06](https://pypi.org/project/langchain-anthropic/1.3.2/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

Try `anthropic 0.75.0` as a boundary case. It satisfies the specifier in `langchain-anthropic 1.3.1` and falls outside the one in 1.3.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `anthropic` used with `langchain-anthropic 1.3.2` meet both `<1.0.0,>=0.75.0` and `<1.0.0,>=0.78.0`? Which constraint could block a rollback?
