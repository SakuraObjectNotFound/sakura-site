---
title: "kernels 0.18.0 · load.get_kernel_with_resolver adds the named parameter kernel_validator"
description: "load.get_kernel_with_resolver names kernel_validator explicitly in kernels 0.18.0. The 0.17.2 signature leaves it off the list. Calling by name? Check your address book."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/kernels/0.18.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "load.get_kernel_with_resolver 在 kernels 0.18.0 明列了 kernel_validator，0.17.2 的签名没列这一项。按名字传参的朋友，请核对一下通讯录。"
updatedDate: 2026-12-12
---

## Comparing 0.17.2 with 0.18.0

Compare the signature of `kernels.load.get_kernel_with_resolver` in 0.17.2 and 0.18.0. Start with the arguments your application passes by name.

- New named parameters · `kernel_validator`
- New names without a default · `kernel_validator`

## Inspect both wheels

The comparison uses `kernels-0.17.2-cp314-cp314t-win32.whl` and `kernels-0.18.0-cp314-cp314t-win32.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "kernels-0.17.2-cp314-cp314t-win32.whl" "kernels.load.get_kernel_with_resolver"
python inspect_ai_wheel.py "kernels-0.18.0-cp314-cp314t-win32.whl" "kernels.load.get_kernel_with_resolver"
```

[PyPI · 0.17.2 · 2026-10-02](https://pypi.org/project/kernels/0.17.2/#files) · [PyPI · 0.18.0 · 2026-10-28](https://pypi.org/project/kernels/0.18.0/#files)

## A regression check for your project

Find a call to `get_kernel_with_resolver` in your tests that worked with 0.17.2. Bind its arguments against the 0.18.0 signature. Record where `kernel_validator` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would keep one call to `kernels.load.get_kernel_with_resolver` that omits `kernel_validator`. The 0.17.2 signature did not require it, but 0.18.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `kernel_validator`? What should happen if it reaches `get_kernel_with_resolver` without that value?
