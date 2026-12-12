---
title: "markitdown 0.1.10 · pre_process.pre_process_docx adds the named parameter archive_limits"
description: "Comparing the 0.1.9 and 0.1.10 Python distributions reveals a change to pre_process.pre_process_docx. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/markitdown/0.1.10/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 markitdown 的 0.1.9 和 0.1.10 两份 Python 发行文件，pre_process.pre_process_docx 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `markitdown.converter_utils.docx.pre_process.pre_process_docx` shows the following differences.

- New named parameters · `archive_limits`

## How to check the evidence

The comparison uses `markitdown-0.1.9-py3-none-any.whl` and `markitdown-0.1.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "markitdown-0.1.9-py3-none-any.whl" "markitdown.converter_utils.docx.pre_process.pre_process_docx"
python inspect_ai_wheel.py "markitdown-0.1.10-py3-none-any.whl" "markitdown.converter_utils.docx.pre_process.pre_process_docx"
```

[PyPI · 0.1.9 · 2026-10-21](https://pypi.org/project/markitdown/0.1.9/#files) · [PyPI · 0.1.10 · 2026-12-03](https://pypi.org/project/markitdown/0.1.10/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `archive_limits` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
