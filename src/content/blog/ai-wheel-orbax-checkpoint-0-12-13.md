---
title: "orbax-checkpoint 0.12.13 · test_utils.is_compression_used adds the named parameter expected_codec"
description: "A quick code review puzzle. Which entry just got a name tag? Compare test_utils.is_compression_used in orbax-checkpoint 0.12.12 and 0.12.13. The newer signature names expected_codec explicitly."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/orbax-checkpoint/0.12.13/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？从 orbax-checkpoint 0.12.12 升到 0.12.13，expected_codec 出现在 test_utils.is_compression_used 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.12.12 with 0.12.13

Compare the signature of `orbax.checkpoint.test_utils.is_compression_used` in 0.12.12 and 0.12.13. Start with the arguments your application passes by name.

- New named parameters · `expected_codec`

## Inspect both wheels

The comparison uses `orbax_checkpoint-0.12.12-py3-none-any.whl` and `orbax_checkpoint-0.12.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.12.12-py3-none-any.whl" "orbax.checkpoint.test_utils.is_compression_used"
python inspect_ai_wheel.py "orbax_checkpoint-0.12.13-py3-none-any.whl" "orbax.checkpoint.test_utils.is_compression_used"
```

[PyPI · 0.12.12 · 2026-11-19](https://pypi.org/project/orbax-checkpoint/0.12.12/#files) · [PyPI · 0.12.13 · 2026-11-30](https://pypi.org/project/orbax-checkpoint/0.12.13/#files)

## A regression check for your project

Take a working 0.12.12 call to `is_compression_used` and repeat it on 0.12.13 with the same arguments. Then pass `expected_codec` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.12.13.

[This month in AI](/ai/month/2026-11/)

## Reflections

`orbax.checkpoint.test_utils.is_compression_used` gained `expected_codec` with a default in 0.12.13. I would first replay the call used in 0.12.12, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `is_compression_used` use when you omit `expected_codec` in 0.12.13? Which observable result would you compare with 0.12.12?
