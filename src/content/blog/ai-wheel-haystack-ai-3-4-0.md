---
title: "haystack-ai 3.4.0 · logging.patch_log_method_to_kwargs_only adds the named parameter default_exc_info"
description: "This name now answers roll call in the signature. haystack-ai 3.4.0 adds default_exc_info to the named parameters of logging.patch_log_method_to_kwargs_only compared with 3.3.0."
pubDate: 2026-10-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-15", "source": "https://pypi.org/project/haystack-ai/3.4.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "这个名字终于能在签名里点到了。haystack-ai 3.3.0 → 3.4.0，logging.patch_log_method_to_kwargs_only 新增显式参数 default_exc_info。"
updatedDate: 2026-12-12
---

## Comparing 3.3.0 with 3.4.0

Compare the signature of `haystack.logging.patch_log_method_to_kwargs_only` in 3.3.0 and 3.4.0. Start with the arguments your application passes by name.

- New named parameters · `default_exc_info`

## Inspect both wheels

The comparison uses `haystack_ai-3.3.0-py3-none-any.whl` and `haystack_ai-3.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "haystack_ai-3.3.0-py3-none-any.whl" "haystack.logging.patch_log_method_to_kwargs_only"
python inspect_ai_wheel.py "haystack_ai-3.4.0-py3-none-any.whl" "haystack.logging.patch_log_method_to_kwargs_only"
```

[PyPI · 3.3.0 · 2026-10-01](https://pypi.org/project/haystack-ai/3.3.0/#files) · [PyPI · 3.4.0 · 2026-10-15](https://pypi.org/project/haystack-ai/3.4.0/#files)

## A regression check for your project

Take a working 3.3.0 call to `patch_log_method_to_kwargs_only` and repeat it on 3.4.0 with the same arguments. Then pass `default_exc_info` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.4.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`haystack.logging.patch_log_method_to_kwargs_only` gained `default_exc_info` with a default in 3.4.0. I would first replay the call used in 3.3.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `patch_log_method_to_kwargs_only` use when you omit `default_exc_info` in 3.4.0? Which observable result would you compare with 3.3.0?
