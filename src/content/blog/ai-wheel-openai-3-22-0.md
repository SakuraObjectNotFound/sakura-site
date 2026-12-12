---
title: "openai 3.22.0 · Templates.create adds the named parameter desktop"
description: "Comparing the 3.21.0 and 3.22.0 Python distributions reveals a change to Templates.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-29", "source": "https://pypi.org/project/openai/3.22.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openai 的 3.21.0 和 3.22.0 两份 Python 发行文件，Templates.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `openai.resources.beta.agents.environments.templates.Templates.create` shows the following differences.

- New named parameters · `desktop`

## How to check the evidence

The comparison uses `openai-3.21.0-py3-none-any.whl` and `openai-3.22.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai-3.21.0-py3-none-any.whl" "openai.resources.beta.agents.environments.templates.Templates.create"
python inspect_ai_wheel.py "openai-3.22.0-py3-none-any.whl" "openai.resources.beta.agents.environments.templates.Templates.create"
```

[PyPI · 3.21.0 · 2026-09-29](https://pypi.org/project/openai/3.21.0/#files) · [PyPI · 3.22.0 · 2026-09-29](https://pypi.org/project/openai/3.22.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `desktop` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
