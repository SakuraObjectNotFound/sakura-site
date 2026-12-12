---
title: "openai-agents 0.16.0 · tar_utils.validate_tarfile adds the named parameter allow_external_symlink_targets"
description: "Comparing the 0.15.3 and 0.16.0 Python distributions reveals a change to tar_utils.validate_tarfile. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-07", "source": "https://pypi.org/project/openai-agents/0.16.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.15.3 和 0.16.0 两份 Python 发行文件，tar_utils.validate_tarfile 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `agents.sandbox.util.tar_utils.validate_tarfile` shows the following differences.

- New named parameters · `allow_external_symlink_targets`

## How to check the evidence

The comparison uses `openai_agents-0.15.3-py3-none-any.whl` and `openai_agents-0.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai_agents-0.15.3-py3-none-any.whl" "agents.sandbox.util.tar_utils.validate_tarfile"
python inspect_ai_wheel.py "openai_agents-0.16.0-py3-none-any.whl" "agents.sandbox.util.tar_utils.validate_tarfile"
```

[PyPI · 0.15.3 · 2026-05-06](https://pypi.org/project/openai-agents/0.15.3/#files) · [PyPI · 0.16.0 · 2026-05-07](https://pypi.org/project/openai-agents/0.16.0/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `allow_external_symlink_targets` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?
