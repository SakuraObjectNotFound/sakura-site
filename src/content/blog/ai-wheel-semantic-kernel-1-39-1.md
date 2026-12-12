---
title: "semantic-kernel 1.39.1 · OracleStore.list_collection_names appears in the wheel"
description: "A comparison of semantic-kernel 1.39.0 and 1.39.1 locates a change at OracleStore.list_collection_names. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-15", "source": "https://pypi.org/project/semantic-kernel/1.39.1/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 semantic-kernel 1.39.0 与 1.39.1 的 Python 源文件，本次记录定位到 OracleStore.list_collection_names。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `semantic_kernel.connectors.oracle.OracleStore.list_collection_names` in 1.39.1. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## How to check the evidence

The comparison uses `semantic_kernel-1.39.0-py3-none-any.whl` and `semantic_kernel-1.39.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.39.0-py3-none-any.whl" "semantic_kernel.connectors.oracle.OracleStore.list_collection_names"
python inspect_ai_wheel.py "semantic_kernel-1.39.1-py3-none-any.whl" "semantic_kernel.connectors.oracle.OracleStore.list_collection_names"
```

[PyPI · 1.39.0 · 2025-11-26](https://pypi.org/project/semantic-kernel/1.39.0/#files) · [PyPI · 1.39.1 · 2026-01-15](https://pypi.org/project/semantic-kernel/1.39.1/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would look up references to `list_collection_names` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?
