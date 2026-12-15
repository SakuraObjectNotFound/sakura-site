---
title: "cohere 5.21.0 · logging.create_logger appears in the wheel"
description: "Same address, but only the newer wheel answers the door. cohere 5.21.0 defines logging.create_logger. The same path in 5.20.7 has no matching definition."
pubDate: 2026-03-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-26", "source": "https://pypi.org/project/cohere/5.21.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "同一个门牌，翻到新版才有人应门。cohere 5.20.7 → 5.21.0，新版源码里找到了 logging.create_logger，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 5.20.7 with 5.21.0

The inspected source contains a definition for `cohere.core.logging.create_logger` in 5.21.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `config`

## Inspect both wheels

The comparison uses `cohere-5.20.7-py3-none-any.whl` and `cohere-5.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "cohere-5.20.7-py3-none-any.whl" "cohere.core.logging.create_logger"
python inspect_ai_wheel.py "cohere-5.21.0-py3-none-any.whl" "cohere.core.logging.create_logger"
```

[PyPI · 5.20.7 · 2026-02-25](https://pypi.org/project/cohere/5.20.7/#files) · [PyPI · 5.21.0 · 2026-03-26](https://pypi.org/project/cohere/5.21.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `create_logger`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-03/)

## Reflections

The 5.21.0 source contains a synchronous definition for `cohere.core.logging.create_logger`. The scan found none at that path in 5.20.7. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 5.20.7 and 5.21.0, where should it check whether `create_logger` is available?
