---
title: "kernels 0.17.0 · layer.use_kernel_forward_from_hub adds the named parameter condition"
description: "Before copying the new example, ask the old wheel if it knows the name. layer.use_kernel_forward_from_hub names condition explicitly in kernels 0.17.0. The 0.16.1 signature leaves it off the list."
pubDate: 2026-09-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-14", "source": "https://pypi.org/project/kernels/0.17.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "复制新版示例之前，先问问旧包认不认这个名字。layer.use_kernel_forward_from_hub 在 kernels 0.17.0 明列了 condition，0.16.1 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.16.1 with 0.17.0

Compare the signature of `kernels.layer.layer.use_kernel_forward_from_hub` in 0.16.1 and 0.17.0. Start with the arguments your application passes by name.

- New named parameters · `condition`

## Inspect both wheels

The comparison uses `kernels-0.16.1-py3-none-any.whl` and `kernels-0.17.0-cp314-cp314t-win32.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "kernels-0.16.1-py3-none-any.whl" "kernels.layer.layer.use_kernel_forward_from_hub"
python inspect_ai_wheel.py "kernels-0.17.0-cp314-cp314t-win32.whl" "kernels.layer.layer.use_kernel_forward_from_hub"
```

[PyPI · 0.16.1 · 2026-08-24](https://pypi.org/project/kernels/0.16.1/#files) · [PyPI · 0.17.0 · 2026-09-14](https://pypi.org/project/kernels/0.17.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

`kernels.layer.layer.use_kernel_forward_from_hub` gained `condition` with a default in 0.17.0. I would first replay the call used in 0.16.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `use_kernel_forward_from_hub` use when you omit `condition` in 0.17.0? Which observable result would you compare with 0.16.1?
