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
updatedDate: 2026-12-12
---

## Comparing 0.1.9 with 0.1.10

Compare the signature of `markitdown.converter_utils.docx.pre_process.pre_process_docx` in 0.1.9 and 0.1.10. Start with the arguments your application passes by name.

- New named parameters · `archive_limits`

## Inspect both wheels

The comparison uses `markitdown-0.1.9-py3-none-any.whl` and `markitdown-0.1.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "markitdown-0.1.9-py3-none-any.whl" "markitdown.converter_utils.docx.pre_process.pre_process_docx"
python inspect_ai_wheel.py "markitdown-0.1.10-py3-none-any.whl" "markitdown.converter_utils.docx.pre_process.pre_process_docx"
```

[PyPI · 0.1.9 · 2026-10-21](https://pypi.org/project/markitdown/0.1.9/#files) · [PyPI · 0.1.10 · 2026-12-03](https://pypi.org/project/markitdown/0.1.10/#files)

## A regression check for your project

Take a working 0.1.9 call to `pre_process_docx` and repeat it on 0.1.10 with the same arguments. Then pass `archive_limits` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.1.10.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `archive_limits` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `pre_process_docx` use when you omit `archive_limits` in 0.1.10? Which observable result would you compare with 0.1.9?
