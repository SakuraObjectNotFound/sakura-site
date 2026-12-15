---
title: "pymilvus 2.6.16 · VolumeFileManager.upload_file_to_volume adds the named parameter upload_concurrency"
description: "pymilvus 2.6.16 adds upload_concurrency to the named parameters of VolumeFileManager.upload_file_to_volume compared with 2.6.15. A new name in the signature. Check the small print before filling it in."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/pymilvus/2.6.16/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "pymilvus 2.6.15 → 2.6.16，VolumeFileManager.upload_file_to_volume 新增显式参数 upload_concurrency。签名多了位来客，先别急着给它填值。"
updatedDate: 2026-12-12
---

## Comparing 2.6.15 with 2.6.16

Compare the signature of `pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume` in 2.6.15 and 2.6.16. Start with the arguments your application passes by name.

- New named parameters · `upload_concurrency`, `max_retries`, `retry_interval`, `progress_callback`, `part_size`

## Inspect both wheels

The comparison uses `pymilvus-2.6.15-py3-none-any.whl` and `pymilvus-2.6.16-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pymilvus-2.6.15-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
python inspect_ai_wheel.py "pymilvus-2.6.16-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
```

[PyPI · 2.6.15 · 2026-06-01](https://pypi.org/project/pymilvus/2.6.15/#files) · [PyPI · 2.6.16 · 2026-06-25](https://pypi.org/project/pymilvus/2.6.16/#files)

## A regression check for your project

Take a working 2.6.15 call to `upload_file_to_volume` and repeat it on 2.6.16 with the same arguments. Then pass `upload_concurrency` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.16.

[This month in AI](/ai/month/2026-06/)

## Reflections

`pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume` gained `upload_concurrency` with a default in 2.6.16. I would first replay the call used in 2.6.15, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume`? What test would tell you whether it still controls `upload_concurrency` after the move from 2.6.15 to 2.6.16?
