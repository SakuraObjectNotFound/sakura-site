---
title: "kernels 0.16.1 · utils.get_kernel adds the named parameter check_arch"
description: "It’s on the nameplate now. Did your old code ever pass it? kernels 0.16.1 adds check_arch to the named parameters of utils.get_kernel compared with 0.16.0."
pubDate: 2026-08-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-24", "source": "https://pypi.org/project/kernels/0.16.1/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "新版把名字写在明处了，旧代码传过它吗？kernels 0.16.0 → 0.16.1，utils.get_kernel 新增显式参数 check_arch。"
updatedDate: 2026-12-12
---

## Comparing 0.16.0 with 0.16.1

Compare the signature of `kernels.utils.get_kernel` in 0.16.0 and 0.16.1. Start with the arguments your application passes by name.

- New named parameters · `check_arch`

## Inspect both wheels

The comparison uses `kernels-0.16.0-py3-none-any.whl` and `kernels-0.16.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "kernels-0.16.0-py3-none-any.whl" "kernels.utils.get_kernel"
python inspect_ai_wheel.py "kernels-0.16.1-py3-none-any.whl" "kernels.utils.get_kernel"
```

[PyPI · 0.16.0 · 2026-06-26](https://pypi.org/project/kernels/0.16.0/#files) · [PyPI · 0.16.1 · 2026-08-24](https://pypi.org/project/kernels/0.16.1/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

`kernels.utils.get_kernel` gained `check_arch` with a default in 0.16.1. I would first replay the call used in 0.16.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `get_kernel` use when you omit `check_arch` in 0.16.1? Which observable result would you compare with 0.16.0?
