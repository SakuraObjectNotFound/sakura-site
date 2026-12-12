---
title: "arize-phoenix-client 1.29.1 · Experiments.delete adds the named parameter delete_project"
description: "Comparing the 1.29.0 and 1.29.1 Python distributions reveals a change to Experiments.delete. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/arize-phoenix-client/1.29.1/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 arize-phoenix-client 的 1.29.0 和 1.29.1 两份 Python 发行文件，Experiments.delete 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `phoenix.client.resources.experiments.Experiments.delete` shows the following differences.

- New named parameters · `delete_project`

## How to check the evidence

The comparison uses `arize_phoenix_client-1.29.0-py3-none-any.whl` and `arize_phoenix_client-1.29.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-1.29.0-py3-none-any.whl" "phoenix.client.resources.experiments.Experiments.delete"
python inspect_ai_wheel.py "arize_phoenix_client-1.29.1-py3-none-any.whl" "phoenix.client.resources.experiments.Experiments.delete"
```

[PyPI · 1.29.0 · 2026-02-13](https://pypi.org/project/arize-phoenix-client/1.29.0/#files) · [PyPI · 1.29.1 · 2026-02-24](https://pypi.org/project/arize-phoenix-client/1.29.1/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `delete_project` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

When page two is empty, which signal tells the caller to stop?
