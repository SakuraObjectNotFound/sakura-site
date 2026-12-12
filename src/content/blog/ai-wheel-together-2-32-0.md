---
title: "together 2.32.0 · files.check_file adds the named parameter progress_callback"
description: "Comparing the 2.31.0 and 2.32.0 Python distributions reveals a change to files.check_file. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/together/2.32.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 2.31.0 和 2.32.0 两份 Python 发行文件，files.check_file 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.31.0 with 2.32.0

Compare the signature of `together.lib.utils.files.check_file` in 2.31.0 and 2.32.0. Start with the arguments your application passes by name.

- New named parameters · `progress_callback`

## Inspect both wheels

The comparison uses `together-2.31.0-py3-none-any.whl` and `together-2.32.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "together-2.31.0-py3-none-any.whl" "together.lib.utils.files.check_file"
python inspect_ai_wheel.py "together-2.32.0-py3-none-any.whl" "together.lib.utils.files.check_file"
```

[PyPI · 2.31.0 · 2026-08-12](https://pypi.org/project/together/2.31.0/#files) · [PyPI · 2.32.0 · 2026-08-26](https://pypi.org/project/together/2.32.0/#files)

## A regression check for your project

Take a working 2.31.0 call to `check_file` and repeat it on 2.32.0 with the same arguments. Then pass `progress_callback` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.32.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `progress_callback` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `check_file` use when you omit `progress_callback` in 2.32.0? Which observable result would you compare with 2.31.0?
