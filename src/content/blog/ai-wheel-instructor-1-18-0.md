---
title: "instructor 1.18.0 · BatchProcessor.create_batch_from_messages adds the named parameter custom_ids"
description: "Comparing the 1.17.0 and 1.18.0 Python distributions reveals a change to BatchProcessor.create_batch_from_messages. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/instructor/1.18.0/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 instructor 的 1.17.0 和 1.18.0 两份 Python 发行文件，BatchProcessor.create_batch_from_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `instructor.batch.processor.BatchProcessor.create_batch_from_messages` shows the following differences.

- New named parameters · `custom_ids`, `strict`

## How to check the evidence

The comparison uses `instructor-1.17.0-py3-none-any.whl` and `instructor-1.18.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "instructor-1.17.0-py3-none-any.whl" "instructor.batch.processor.BatchProcessor.create_batch_from_messages"
python inspect_ai_wheel.py "instructor-1.18.0-py3-none-any.whl" "instructor.batch.processor.BatchProcessor.create_batch_from_messages"
```

[PyPI · 1.17.0 · 2026-09-09](https://pypi.org/project/instructor/1.17.0/#files) · [PyPI · 1.18.0 · 2026-11-26](https://pypi.org/project/instructor/1.18.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `custom_ids` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
