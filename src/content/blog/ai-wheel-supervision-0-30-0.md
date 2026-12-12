---
title: "supervision 0.30.0 · downloader.download_assets adds the named parameter directory"
description: "Comparing the 0.29.1 and 0.30.0 Python distributions reveals a change to downloader.download_assets. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/supervision/0.30.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 supervision 的 0.29.1 和 0.30.0 两份 Python 发行文件，downloader.download_assets 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.29.1 with 0.30.0

Compare the signature of `supervision.assets.downloader.download_assets` in 0.29.1 and 0.30.0. Start with the arguments your application passes by name.

- New named parameters · `directory`

## Inspect both wheels

The comparison uses `supervision-0.29.1-py3-none-any.whl` and `supervision-0.30.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "supervision-0.29.1-py3-none-any.whl" "supervision.assets.downloader.download_assets"
python inspect_ai_wheel.py "supervision-0.30.0-py3-none-any.whl" "supervision.assets.downloader.download_assets"
```

[PyPI · 0.29.1 · 2026-06-23](https://pypi.org/project/supervision/0.29.1/#files) · [PyPI · 0.30.0 · 2026-08-04](https://pypi.org/project/supervision/0.30.0/#files)

## A regression check for your project

Take a working 0.29.1 call to `download_assets` and repeat it on 0.30.0 with the same arguments. Then pass `directory` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.30.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `directory` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `download_assets` use when you omit `directory` in 0.30.0? Which observable result would you compare with 0.29.1?
