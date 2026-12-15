---
title: "kernels 0.13.0 · utils.load_kernel adds the named parameter backend"
description: "It’s on the nameplate now. Did your old code ever pass it? utils.load_kernel names backend explicitly in kernels 0.13.0. The 0.12.3 signature leaves it off the list."
pubDate: 2026-04-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-10", "source": "https://pypi.org/project/kernels/0.13.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "新版把名字写在明处了，旧代码传过它吗？utils.load_kernel 在 kernels 0.13.0 明列了 backend，0.12.3 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.12.3 with 0.13.0

Compare the signature of `kernels.utils.load_kernel` in 0.12.3 and 0.13.0. Start with the arguments your application passes by name.

- New named parameters · `backend`

## Inspect both wheels

The comparison uses `kernels-0.12.3-py3-none-any.whl` and `kernels-0.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "kernels-0.12.3-py3-none-any.whl" "kernels.utils.load_kernel"
python inspect_ai_wheel.py "kernels-0.13.0-py3-none-any.whl" "kernels.utils.load_kernel"
```

[PyPI · 0.12.3 · 2026-03-20](https://pypi.org/project/kernels/0.12.3/#files) · [PyPI · 0.13.0 · 2026-04-10](https://pypi.org/project/kernels/0.13.0/#files)

## A regression check for your project

Take a working 0.12.3 call to `load_kernel` and repeat it on 0.13.0 with the same arguments. Then pass `backend` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.13.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

`kernels.utils.load_kernel` gained `backend` with a default in 0.13.0. I would first replay the call used in 0.12.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `load_kernel` use when you omit `backend` in 0.13.0? Which observable result would you compare with 0.12.3?
