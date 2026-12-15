---
title: "together 2.32.0 · files.check_file adds the named parameter progress_callback"
description: "files.check_file names progress_callback explicitly in together 2.32.0. The 2.31.0 signature leaves it off the list. Two wheels on the table. Who got the extra seat?"
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/together/2.32.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "files.check_file 在 together 2.32.0 明列了 progress_callback，2.31.0 的签名没列这一项。两份 wheel 摊在桌上，多出来的座位留给了谁？"
updatedDate: 2026-12-12
---

## Comparing 2.31.0 with 2.32.0

Compare the signature of `together.lib.utils.files.check_file` in 2.31.0 and 2.32.0. Start with the arguments your application passes by name.

- New named parameters · `progress_callback`

## Inspect both wheels

The comparison uses `together-2.31.0-py3-none-any.whl` and `together-2.32.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "together-2.31.0-py3-none-any.whl" "together.lib.utils.files.check_file"
python inspect_ai_wheel.py "together-2.32.0-py3-none-any.whl" "together.lib.utils.files.check_file"
```

[PyPI · 2.31.0 · 2026-08-12](https://pypi.org/project/together/2.31.0/#files) · [PyPI · 2.32.0 · 2026-08-26](https://pypi.org/project/together/2.32.0/#files)

## A regression check for your project

Take a working 2.31.0 call to `check_file` and repeat it on 2.32.0 with the same arguments. Then pass `progress_callback` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.32.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

`together.lib.utils.files.check_file` gained `progress_callback` with a default in 2.32.0. I would first replay the call used in 2.31.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `check_file` use when you omit `progress_callback` in 2.32.0? Which observable result would you compare with 2.31.0?
