---
title: "sglang 0.5.7 · bench_serving.sample_generated_shared_prefix_requests adds the named parameter range_ratio"
description: "Comparing the 0.5.6 and 0.5.7 Python distributions reveals a change to bench_serving.sample_generated_shared_prefix_requests. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-01", "source": "https://pypi.org/project/sglang/0.5.7/#files", "publisher": "sglang · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 sglang 的 0.5.6 和 0.5.7 两份 Python 发行文件，bench_serving.sample_generated_shared_prefix_requests 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.5.6 with 0.5.7

Compare the signature of `sglang.bench_serving.sample_generated_shared_prefix_requests` in 0.5.6 and 0.5.7. Start with the arguments your application passes by name.

- New named parameters · `range_ratio`
- New names without a default · `range_ratio`

## Inspect both wheels

The comparison uses `sglang-0.5.6-py3-none-any.whl` and `sglang-0.5.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sglang-0.5.6-py3-none-any.whl" "sglang.bench_serving.sample_generated_shared_prefix_requests"
python inspect_ai_wheel.py "sglang-0.5.7-py3-none-any.whl" "sglang.bench_serving.sample_generated_shared_prefix_requests"
```

[PyPI · 0.5.6 · 2025-12-03](https://pypi.org/project/sglang/0.5.6/#files) · [PyPI · 0.5.7 · 2026-01-01](https://pypi.org/project/sglang/0.5.7/#files)

## A regression check for your project

Find a call to `sample_generated_shared_prefix_requests` in your tests that worked with 0.5.6. Bind its arguments against the 0.5.7 signature. Record where `range_ratio` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `range_ratio` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `range_ratio`? What should happen if it reaches `sample_generated_shared_prefix_requests` without that value?
