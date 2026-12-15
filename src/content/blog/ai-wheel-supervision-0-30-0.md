---
title: "supervision 0.30.0 · downloader.download_assets adds the named parameter directory"
description: "supervision 0.30.0 adds directory to the named parameters of downloader.download_assets compared with 0.29.1. It’s on the nameplate now. Did your old code ever pass it?"
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/supervision/0.30.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "supervision 0.29.1 → 0.30.0，downloader.download_assets 新增显式参数 directory。新版把名字写在明处了，旧代码传过它吗？"
updatedDate: 2026-12-12
---

## Comparing 0.29.1 with 0.30.0

Compare the signature of `supervision.assets.downloader.download_assets` in 0.29.1 and 0.30.0. Start with the arguments your application passes by name.

- New named parameters · `directory`

## Inspect both wheels

The comparison uses `supervision-0.29.1-py3-none-any.whl` and `supervision-0.30.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "supervision-0.29.1-py3-none-any.whl" "supervision.assets.downloader.download_assets"
python inspect_ai_wheel.py "supervision-0.30.0-py3-none-any.whl" "supervision.assets.downloader.download_assets"
```

[PyPI · 0.29.1 · 2026-06-23](https://pypi.org/project/supervision/0.29.1/#files) · [PyPI · 0.30.0 · 2026-08-04](https://pypi.org/project/supervision/0.30.0/#files)

## A regression check for your project

Take a working 0.29.1 call to `download_assets` and repeat it on 0.30.0 with the same arguments. Then pass `directory` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.30.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

`supervision.assets.downloader.download_assets` gained `directory` with a default in 0.30.0. I would first replay the call used in 0.29.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `download_assets` use when you omit `directory` in 0.30.0? Which observable result would you compare with 0.29.1?
