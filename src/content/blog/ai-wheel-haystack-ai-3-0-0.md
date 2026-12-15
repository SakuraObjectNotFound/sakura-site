---
title: "haystack-ai 3.0.0 · logging.configure_logging adds the named parameter logger_name"
description: "This name now answers roll call in the signature. haystack-ai 3.0.0 adds logger_name to the named parameters of logging.configure_logging compared with 2.31.0."
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/haystack-ai/3.0.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "这个名字终于能在签名里点到了。haystack-ai 2.31.0 → 3.0.0，logging.configure_logging 新增显式参数 logger_name。"
updatedDate: 2026-12-12
---

## Comparing 2.31.0 with 3.0.0

Compare the signature of `haystack.logging.configure_logging` in 2.31.0 and 3.0.0. Start with the arguments your application passes by name.

- New named parameters · `logger_name`, `propagate`, `configure_structlog`

## Inspect both wheels

The comparison uses `haystack_ai-2.31.0-py3-none-any.whl` and `haystack_ai-3.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "haystack_ai-2.31.0-py3-none-any.whl" "haystack.logging.configure_logging"
python inspect_ai_wheel.py "haystack_ai-3.0.0-py3-none-any.whl" "haystack.logging.configure_logging"
```

[PyPI · 2.31.0 · 2026-07-08](https://pypi.org/project/haystack-ai/2.31.0/#files) · [PyPI · 3.0.0 · 2026-07-20](https://pypi.org/project/haystack-ai/3.0.0/#files)

## A regression check for your project

Take a working 2.31.0 call to `configure_logging` and repeat it on 3.0.0 with the same arguments. Then pass `logger_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

`haystack.logging.configure_logging` gained `logger_name` with a default in 3.0.0. I would first replay the call used in 2.31.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `haystack.logging.configure_logging`? What test would tell you whether it still controls `logger_name` after the move from 2.31.0 to 3.0.0?
