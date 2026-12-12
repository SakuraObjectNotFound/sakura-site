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
---

## What changed in the distributions

The definition of `pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume` shows the following differences.

- New named parameters · `upload_concurrency`, `max_retries`, `retry_interval`, `progress_callback`, `part_size`

## How to check the evidence

The comparison uses `pymilvus-2.6.15-py3-none-any.whl` and `pymilvus-2.6.16-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymilvus-2.6.15-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
python inspect_ai_wheel.py "pymilvus-2.6.16-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
```

[PyPI · 2.6.15 · 2026-06-01](https://pypi.org/project/pymilvus/2.6.15/#files) · [PyPI · 2.6.16 · 2026-06-25](https://pypi.org/project/pymilvus/2.6.16/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `upload_concurrency` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
