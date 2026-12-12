---
title: "comet-ml 3.58.6 · connection_upload.send_direct_s3_multipart_file adds the named parameter multipart_options"
description: "Comparing the 3.58.5 and 3.58.6 Python distributions reveals a change to connection_upload.send_direct_s3_multipart_file. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/comet-ml/3.58.6/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 comet-ml 的 3.58.5 和 3.58.6 两份 Python 发行文件，connection_upload.send_direct_s3_multipart_file 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `comet_ml.connection.connection_upload.send_direct_s3_multipart_file` shows the following differences.

- New named parameters · `multipart_options`, `parts_pool`
- New names without a default · `multipart_options`

## How to check the evidence

The comparison uses `comet_ml-3.58.5-py3-none-any.whl` and `comet_ml-3.58.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.5-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
python inspect_ai_wheel.py "comet_ml-3.58.6-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
```

[PyPI · 3.58.5 · 2026-08-18](https://pypi.org/project/comet-ml/3.58.5/#files) · [PyPI · 3.58.6 · 2026-08-27](https://pypi.org/project/comet-ml/3.58.6/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `multipart_options` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
