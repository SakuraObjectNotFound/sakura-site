---
title: "agno 2.5.11 · GoogleDriveTools.list_files adds the named parameter page_token"
description: "Comparing the 2.5.10 and 2.5.11 Python distributions reveals a change to GoogleDriveTools.list_files. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-26", "source": "https://pypi.org/project/agno/2.5.11/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 2.5.10 和 2.5.11 两份 Python 发行文件，GoogleDriveTools.list_files 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.5.10 with 2.5.11

Compare the signature of `agno.tools.google.drive.GoogleDriveTools.list_files` in 2.5.10 and 2.5.11. Start with the arguments your application passes by name.

- New named parameters · `page_token`

## Inspect both wheels

The comparison uses `agno-2.5.10-py3-none-any.whl` and `agno-2.5.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-2.5.10-py3-none-any.whl" "agno.tools.google.drive.GoogleDriveTools.list_files"
python inspect_ai_wheel.py "agno-2.5.11-py3-none-any.whl" "agno.tools.google.drive.GoogleDriveTools.list_files"
```

[PyPI · 2.5.10 · 2026-03-17](https://pypi.org/project/agno/2.5.10/#files) · [PyPI · 2.5.11 · 2026-03-26](https://pypi.org/project/agno/2.5.11/#files)

## A regression check for your project

Take a working 2.5.10 call to `list_files` and repeat it on 2.5.11 with the same arguments. Then pass `page_token` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.5.11.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `page_token` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `list_files` use when you omit `page_token` in 2.5.11? Which observable result would you compare with 2.5.10?
