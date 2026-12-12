---
title: "agno 3.0.0 · FirestoreDb.get_eval_run adds the named parameter user_id"
description: "Comparing the 2.9.0 and 3.0.0 Python distributions reveals a change to FirestoreDb.get_eval_run. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-24", "source": "https://pypi.org/project/agno/3.0.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 2.9.0 和 3.0.0 两份 Python 发行文件，FirestoreDb.get_eval_run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.9.0 with 3.0.0

Compare the signature of `agno.db.firestore.firestore.FirestoreDb.get_eval_run` in 2.9.0 and 3.0.0. Start with the arguments your application passes by name.

- New named parameters · `user_id`

## Inspect both wheels

The comparison uses `agno-2.9.0-py3-none-any.whl` and `agno-3.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-2.9.0-py3-none-any.whl" "agno.db.firestore.firestore.FirestoreDb.get_eval_run"
python inspect_ai_wheel.py "agno-3.0.0-py3-none-any.whl" "agno.db.firestore.firestore.FirestoreDb.get_eval_run"
```

[PyPI · 2.9.0 · 2026-08-13](https://pypi.org/project/agno/2.9.0/#files) · [PyPI · 3.0.0 · 2026-08-24](https://pypi.org/project/agno/3.0.0/#files)

## A regression check for your project

Take a working 2.9.0 call to `get_eval_run` and repeat it on 3.0.0 with the same arguments. Then pass `user_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `user_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_eval_run` use when you omit `user_id` in 3.0.0? Which observable result would you compare with 2.9.0?
