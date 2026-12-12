---
title: "agno 3.1.0 · DbFileSystem.list adds the named parameter user_id"
description: "Comparing the 3.0.11 and 3.1.0 Python distributions reveals a change to DbFileSystem.list. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-01", "source": "https://pypi.org/project/agno/3.1.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 3.0.11 和 3.1.0 两份 Python 发行文件，DbFileSystem.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `agno.fs.db.DbFileSystem.list` shows the following differences.

- New named parameters · `user_id`

## How to check the evidence

The comparison uses `agno-3.0.11-py3-none-any.whl` and `agno-3.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-3.0.11-py3-none-any.whl" "agno.fs.db.DbFileSystem.list"
python inspect_ai_wheel.py "agno-3.1.0-py3-none-any.whl" "agno.fs.db.DbFileSystem.list"
```

[PyPI · 3.0.11 · 2026-09-23](https://pypi.org/project/agno/3.0.11/#files) · [PyPI · 3.1.0 · 2026-10-01](https://pypi.org/project/agno/3.1.0/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `user_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
