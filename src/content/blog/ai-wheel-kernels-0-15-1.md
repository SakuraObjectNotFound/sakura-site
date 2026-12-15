---
title: "kernels 0.15.1 · utils.load_kernel adds the named parameter revision"
description: "kernels 0.15.1 adds revision to the named parameters of utils.load_kernel compared with 0.14.1. Take a before-and-after photo of the parameter list. This name stands out."
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-29", "source": "https://pypi.org/project/kernels/0.15.1/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "kernels 0.14.1 → 0.15.1，utils.load_kernel 新增显式参数 revision。给参数表拍张前后对比照，这个名字很抢镜。"
updatedDate: 2026-12-12
---

## Comparing 0.14.1 with 0.15.1

Compare the signature of `kernels.utils.load_kernel` in 0.14.1 and 0.15.1. Start with the arguments your application passes by name.

- New named parameters · `revision`

## Inspect both wheels

The comparison uses `kernels-0.14.1-py3-none-any.whl` and `kernels-0.15.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "kernels-0.14.1-py3-none-any.whl" "kernels.utils.load_kernel"
python inspect_ai_wheel.py "kernels-0.15.1-py3-none-any.whl" "kernels.utils.load_kernel"
```

[PyPI · 0.14.1 · 2026-05-14](https://pypi.org/project/kernels/0.14.1/#files) · [PyPI · 0.15.1 · 2026-05-29](https://pypi.org/project/kernels/0.15.1/#files)

## A regression check for your project

Take a working 0.14.1 call to `load_kernel` and repeat it on 0.15.1 with the same arguments. Then pass `revision` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.15.1.

[This month in AI](/ai/month/2026-05/)

## Reflections

`kernels.utils.load_kernel` gained `revision` with a default in 0.15.1. I would first replay the call used in 0.14.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `load_kernel` use when you omit `revision` in 0.15.1? Which observable result would you compare with 0.14.1?
