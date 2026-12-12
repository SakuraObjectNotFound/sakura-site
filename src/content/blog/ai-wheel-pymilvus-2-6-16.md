---
title: "pymilvus 2.6.16 · VolumeFileManager.upload_file_to_volume adds the named parameter upload_concurrency"
description: "Comparing the 2.6.15 and 2.6.16 Python distributions reveals a change to VolumeFileManager.upload_file_to_volume. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/pymilvus/2.6.16/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 pymilvus 的 2.6.15 和 2.6.16 两份 Python 发行文件，VolumeFileManager.upload_file_to_volume 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.6.15 with 2.6.16

Compare the signature of `pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume` in 2.6.15 and 2.6.16. Start with the arguments your application passes by name.

- New named parameters · `upload_concurrency`, `max_retries`, `retry_interval`, `progress_callback`, `part_size`

## Inspect both wheels

The comparison uses `pymilvus-2.6.15-py3-none-any.whl` and `pymilvus-2.6.16-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymilvus-2.6.15-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
python inspect_ai_wheel.py "pymilvus-2.6.16-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
```

[PyPI · 2.6.15 · 2026-06-01](https://pypi.org/project/pymilvus/2.6.15/#files) · [PyPI · 2.6.16 · 2026-06-25](https://pypi.org/project/pymilvus/2.6.16/#files)

## A regression check for your project

Take a working 2.6.15 call to `upload_file_to_volume` and repeat it on 2.6.16 with the same arguments. Then pass `upload_concurrency` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.16.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `upload_concurrency` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `upload_file_to_volume` use when you omit `upload_concurrency` in 2.6.16? Which observable result would you compare with 2.6.15?
