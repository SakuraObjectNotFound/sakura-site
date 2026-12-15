---
title: "semantic-kernel 1.41.1 · chat_history_reducer_utils.locate_safe_reduction_index in the release files"
description: "Overlay both signatures and this name pops out. chat_history_reducer_utils.locate_safe_reduction_index names has_system_message explicitly in semantic-kernel 1.41.1. The 1.41.0 signature leaves it off the list."
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/semantic-kernel/1.41.1/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "把两版签名叠在一起，这个名字就冒出来了。chat_history_reducer_utils.locate_safe_reduction_index 在 semantic-kernel 1.41.1 明列了 has_system_message，1.41.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.41.0 with 1.41.1

Compare the signature of `semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index` in 1.41.0 and 1.41.1. Start with the arguments your application passes by name.

- New named parameters · `has_system_message`

## Inspect both wheels

The comparison uses `semantic_kernel-1.41.0-py3-none-any.whl` and `semantic_kernel-1.41.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.41.0-py3-none-any.whl" "semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index"
python inspect_ai_wheel.py "semantic_kernel-1.41.1-py3-none-any.whl" "semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index"
```

[PyPI · 1.41.0 · 2026-03-13](https://pypi.org/project/semantic-kernel/1.41.0/#files) · [PyPI · 1.41.1 · 2026-03-25](https://pypi.org/project/semantic-kernel/1.41.1/#files)

## A regression check for your project

Take a working 1.41.0 call to `locate_safe_reduction_index` and repeat it on 1.41.1 with the same arguments. Then pass `has_system_message` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.41.1.

[This month in AI](/ai/month/2026-03/)

## Reflections

`semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index` gained `has_system_message` with a default in 1.41.1. I would first replay the call used in 1.41.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `locate_safe_reduction_index` use when you omit `has_system_message` in 1.41.1? Which observable result would you compare with 1.41.0?
