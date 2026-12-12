---
title: "strands-agents 1.50.0 · httpx in the dependency manifest"
description: "Compare the strands-agents manifests for 1.48.0 and 1.50.0 to see how httpx affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://pypi.org/project/strands-agents/1.50.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 strands-agents 1.48.0 与 1.50.0 的发行元数据，检查 httpx 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.48.0 with 1.50.0

Find `httpx` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.48.0 and 1.50.0. A dependency can also arrive through another package.

| Release | Declaration for httpx |
|---|---|
| 1.48.0 | not listed directly |
| 1.50.0 | `<1.0.0,>=0.28.1` |

## Inspect both wheels

The comparison uses `strands_agents-1.48.0-py3-none-any.whl` and `strands_agents-1.50.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "strands_agents-1.48.0-py3-none-any.whl"
python inspect_ai_wheel.py "strands_agents-1.50.0-py3-none-any.whl"
```

[PyPI · 1.48.0 · 2026-07-17](https://pypi.org/project/strands-agents/1.48.0/#files) · [PyPI · 1.50.0 · 2026-07-24](https://pypi.org/project/strands-agents/1.50.0/#files)

[This month in AI](/ai/month/2026-07/)

## Reflections

I would place the project lock entry for httpx beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `httpx`? What version would the resolver pick after the upgrade?
