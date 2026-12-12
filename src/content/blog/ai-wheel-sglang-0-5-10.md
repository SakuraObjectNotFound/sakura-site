---
title: "sglang 0.5.10 · bench_one_batch.latency_test_run_once adds the named parameter profile_start_step"
description: "Comparing the 0.5.9 and 0.5.10 Python distributions reveals a change to bench_one_batch.latency_test_run_once. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-05", "source": "https://pypi.org/project/sglang/0.5.10/#files", "publisher": "sglang · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 sglang 的 0.5.9 和 0.5.10 两份 Python 发行文件，bench_one_batch.latency_test_run_once 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `sglang.bench_one_batch.latency_test_run_once` shows the following differences.

- New named parameters · `profile_start_step`, `profile_steps`
- Names found only in the earlier definition · `device`
- Names formerly required in the definition · `device`

## How to check the evidence

The comparison uses `sglang-0.5.9-py3-none-any.whl` and `sglang-0.5.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sglang-0.5.9-py3-none-any.whl" "sglang.bench_one_batch.latency_test_run_once"
python inspect_ai_wheel.py "sglang-0.5.10-py3-none-any.whl" "sglang.bench_one_batch.latency_test_run_once"
```

[PyPI · 0.5.9 · 2026-02-23](https://pypi.org/project/sglang/0.5.9/#files) · [PyPI · 0.5.10 · 2026-04-05](https://pypi.org/project/sglang/0.5.10/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `profile_start_step` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
