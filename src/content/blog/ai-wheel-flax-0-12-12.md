---
title: "flax 0.12.12 · Module.sow adds the named parameter capture_noop"
description: "Meet the new arrival. Did it bring a default? Compare Module.sow in flax 0.12.10 and 0.12.12. The newer signature names capture_noop explicitly."
pubDate: 2026-10-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-27", "source": "https://pypi.org/project/flax/0.12.12/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？从 flax 0.12.10 升到 0.12.12，capture_noop 出现在 Module.sow 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.12.10 with 0.12.12

Compare the signature of `flax.nnx.module.Module.sow` in 0.12.10 and 0.12.12. Start with the arguments your application passes by name.

- New named parameters · `capture_noop`

## Inspect both wheels

The comparison uses `flax-0.12.10-py3-none-any.whl` and `flax-0.12.12-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "flax-0.12.10-py3-none-any.whl" "flax.nnx.module.Module.sow"
python inspect_ai_wheel.py "flax-0.12.12-py3-none-any.whl" "flax.nnx.module.Module.sow"
```

[PyPI · 0.12.10 · 2026-09-24](https://pypi.org/project/flax/0.12.10/#files) · [PyPI · 0.12.12 · 2026-10-27](https://pypi.org/project/flax/0.12.12/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

`flax.nnx.module.Module.sow` gained `capture_noop` with a default in 0.12.12. I would first replay the call used in 0.12.10, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `sow` use when you omit `capture_noop` in 0.12.12? Which observable result would you compare with 0.12.10?
