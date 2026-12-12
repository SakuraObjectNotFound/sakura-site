---
title: "langchain-anthropic 1.3.5 · langchain-core in the dependency manifest"
description: "Compare the langchain-anthropic manifests for 1.3.4 and 1.3.5 to see how langchain-core affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-14", "source": "https://pypi.org/project/langchain-anthropic/1.3.5/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-anthropic 1.3.4 与 1.3.5 的发行元数据，检查 langchain-core 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.3.4 with 1.3.5

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.3.4 and 1.3.5. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.3.4 | `<2.0.0,>=1.2.15` |
| 1.3.5 | `<2.0.0,>=1.2.19` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.3.4-py3-none-any.whl` and `langchain_anthropic-1.3.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.3.4-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.3.5-py3-none-any.whl"
```

[PyPI · 1.3.4 · 2026-02-24](https://pypi.org/project/langchain-anthropic/1.3.4/#files) · [PyPI · 1.3.5 · 2026-03-14](https://pypi.org/project/langchain-anthropic/1.3.5/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would place the project lock entry for langchain-core beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `langchain-core`? What version would the resolver pick after the upgrade?
