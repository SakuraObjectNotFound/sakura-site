---
title: "sglang 0.5.10 · bench_one_batch.latency_test_run_once adds the named parameter profile_start_step"
description: "Is your wrapper still reading the old script? sglang 0.5.10 adds profile_start_step to the named parameters of bench_one_batch.latency_test_run_once compared with 0.5.9."
pubDate: 2026-04-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-05", "source": "https://pypi.org/project/sglang/0.5.10/#files", "publisher": "sglang · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "包装函数还背着旧台词吗？sglang 0.5.9 → 0.5.10，bench_one_batch.latency_test_run_once 新增显式参数 profile_start_step。"
updatedDate: 2026-12-12
---

## Comparing 0.5.9 with 0.5.10

Compare the signature of `sglang.bench_one_batch.latency_test_run_once` in 0.5.9 and 0.5.10. Start with the arguments your application passes by name.

- New named parameters · `profile_start_step`, `profile_steps`
- Names found only in the earlier definition · `device`
- Names formerly required in the definition · `device`

## Inspect both wheels

The comparison uses `sglang-0.5.9-py3-none-any.whl` and `sglang-0.5.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sglang-0.5.9-py3-none-any.whl" "sglang.bench_one_batch.latency_test_run_once"
python inspect_ai_wheel.py "sglang-0.5.10-py3-none-any.whl" "sglang.bench_one_batch.latency_test_run_once"
```

[PyPI · 0.5.9 · 2026-02-23](https://pypi.org/project/sglang/0.5.9/#files) · [PyPI · 0.5.10 · 2026-04-05](https://pypi.org/project/sglang/0.5.10/#files)

## A regression check for your project

Search your call sites for `device`. Trace one value through the wrapper down to `latency_test_run_once`. Test the call with the same input on 0.5.9 and 0.5.10, and check where each version consumes that value.

[This month in AI](/ai/month/2026-04/)

## Reflections

For `sglang 0.5.10`, I would search configuration dictionaries for `device`. The signature of `sglang.bench_one_batch.latency_test_run_once` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `sglang.bench_one_batch.latency_test_run_once`? What test would tell you whether it still controls `device` after the move from 0.5.9 to 0.5.10?
