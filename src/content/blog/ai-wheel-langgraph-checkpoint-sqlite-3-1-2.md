---
title: "langgraph-checkpoint-sqlite 3.1.2 · utils.load_pending_writes appears in the wheel"
description: "A comparison of langgraph-checkpoint-sqlite 3.1.1 and 3.1.2 locates a change at utils.load_pending_writes. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-10-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-12", "source": "https://pypi.org/project/langgraph-checkpoint-sqlite/3.1.2/#files", "publisher": "langgraph-checkpoint-sqlite · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langgraph-checkpoint-sqlite 3.1.1 与 3.1.2 的 Python 源文件，本次记录定位到 utils.load_pending_writes。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `langgraph.checkpoint.sqlite.utils.load_pending_writes` in 3.1.2. The corresponding path in the other wheel has no matching definition.

Named parameters: `rows`, `serde`

Parameters with no declared default include `rows`, `serde`.

## How to check the evidence

The comparison uses `langgraph_checkpoint_sqlite-3.1.1-py3-none-any.whl` and `langgraph_checkpoint_sqlite-3.1.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.1.1-py3-none-any.whl" "langgraph.checkpoint.sqlite.utils.load_pending_writes"
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.1.2-py3-none-any.whl" "langgraph.checkpoint.sqlite.utils.load_pending_writes"
```

[PyPI · 3.1.1 · 2026-07-30](https://pypi.org/project/langgraph-checkpoint-sqlite/3.1.1/#files) · [PyPI · 3.1.2 · 2026-10-12](https://pypi.org/project/langgraph-checkpoint-sqlite/3.1.2/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would look up references to `load_pending_writes` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?
