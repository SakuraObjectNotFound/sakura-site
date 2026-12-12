---
title: "google-genai 2.21.0 · Files.download adds the named parameter destination"
description: "Comparing the 2.20.0 and 2.21.0 Python distributions reveals a change to Files.download. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-31", "source": "https://pypi.org/project/google-genai/2.21.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 google-genai 的 2.20.0 和 2.21.0 两份 Python 发行文件，Files.download 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.20.0 with 2.21.0

Compare the signature of `google.genai.files.Files.download` in 2.20.0 and 2.21.0. Start with the arguments your application passes by name.

- New named parameters · `destination`

## Inspect both wheels

The comparison uses `google_genai-2.20.0-py3-none-any.whl` and `google_genai-2.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_genai-2.20.0-py3-none-any.whl" "google.genai.files.Files.download"
python inspect_ai_wheel.py "google_genai-2.21.0-py3-none-any.whl" "google.genai.files.Files.download"
```

[PyPI · 2.20.0 · 2026-08-25](https://pypi.org/project/google-genai/2.20.0/#files) · [PyPI · 2.21.0 · 2026-08-31](https://pypi.org/project/google-genai/2.21.0/#files)

## A regression check for your project

Take a working 2.20.0 call to `download` and repeat it on 2.21.0 with the same arguments. Then pass `destination` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.21.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `destination` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `download` use when you omit `destination` in 2.21.0? Which observable result would you compare with 2.20.0?
