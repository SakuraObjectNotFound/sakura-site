---
title: "sglang 0.5.7 · bench_serving.sample_generated_shared_prefix_requests adds the named parameter range_ratio"
description: "A new name in the signature. Check the small print before filling it in. bench_serving.sample_generated_shared_prefix_requests names range_ratio explicitly in sglang 0.5.7. The 0.5.6 signature leaves it off the list."
pubDate: 2026-01-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-01", "source": "https://pypi.org/project/sglang/0.5.7/#files", "publisher": "sglang · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。bench_serving.sample_generated_shared_prefix_requests 在 sglang 0.5.7 明列了 range_ratio，0.5.6 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.5.6 with 0.5.7

Compare the signature of `sglang.bench_serving.sample_generated_shared_prefix_requests` in 0.5.6 and 0.5.7. Start with the arguments your application passes by name.

- New named parameters · `range_ratio`
- New names without a default · `range_ratio`

## Inspect both wheels

The comparison uses `sglang-0.5.6-py3-none-any.whl` and `sglang-0.5.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sglang-0.5.6-py3-none-any.whl" "sglang.bench_serving.sample_generated_shared_prefix_requests"
python inspect_ai_wheel.py "sglang-0.5.7-py3-none-any.whl" "sglang.bench_serving.sample_generated_shared_prefix_requests"
```

[PyPI · 0.5.6 · 2025-12-03](https://pypi.org/project/sglang/0.5.6/#files) · [PyPI · 0.5.7 · 2026-01-01](https://pypi.org/project/sglang/0.5.7/#files)

## A regression check for your project

Find a call to `sample_generated_shared_prefix_requests` in your tests that worked with 0.5.6. Bind its arguments against the 0.5.7 signature. Record where `range_ratio` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would keep one call to `sglang.bench_serving.sample_generated_shared_prefix_requests` that omits `range_ratio`. The 0.5.6 signature did not require it, but 0.5.7 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `range_ratio`? What should happen if it reaches `sample_generated_shared_prefix_requests` without that value?
