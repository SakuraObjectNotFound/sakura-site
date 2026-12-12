---
title: "label-studio-sdk 2.1.1 · S3Client.create adds the named parameter regex_filter"
description: "Comparing the 2.1.0 and 2.1.1 Python distributions reveals a change to S3Client.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-10", "source": "https://pypi.org/project/label-studio-sdk/2.1.1/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.1.0 和 2.1.1 两份 Python 发行文件，S3Client.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `label_studio_sdk.export_storage.s3.client.S3Client.create` shows the following differences.

- New named parameters · `regex_filter`, `synchronizable`, `use_blob_urls`
- New names without a default · `project`

## How to check the evidence

The comparison uses `label_studio_sdk-2.1.0-py3-none-any.whl` and `label_studio_sdk-2.1.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.0-py3-none-any.whl" "label_studio_sdk.export_storage.s3.client.S3Client.create"
python inspect_ai_wheel.py "label_studio_sdk-2.1.1-py3-none-any.whl" "label_studio_sdk.export_storage.s3.client.S3Client.create"
```

[PyPI · 2.1.0 · 2026-07-15](https://pypi.org/project/label-studio-sdk/2.1.0/#files) · [PyPI · 2.1.1 · 2026-08-10](https://pypi.org/project/label-studio-sdk/2.1.1/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `regex_filter` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
