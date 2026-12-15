---
title: "anthropic 1.10.0 · SyncPageCursor.has_next_page appears in the wheel"
description: "anthropic 1.10.0 defines SyncPageCursor.has_next_page. The same path in 1.9.0 has no matching definition. Found the name. Now read the signatures on the guest book."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/anthropic/1.10.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "anthropic 1.9.0 → 1.10.0，新版源码里找到了 SyncPageCursor.has_next_page，旧包同一路径没有对应定义。名字找到了，接着看看签名里写了谁。"
updatedDate: 2026-12-12
---

## Comparing 1.9.0 with 1.10.0

The inspected source contains a definition for `anthropic.pagination.SyncPageCursor.has_next_page` in 1.10.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `anthropic-1.9.0-py3-none-any.whl` and `anthropic-1.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "anthropic-1.9.0-py3-none-any.whl" "anthropic.pagination.SyncPageCursor.has_next_page"
python inspect_ai_wheel.py "anthropic-1.10.0-py3-none-any.whl" "anthropic.pagination.SyncPageCursor.has_next_page"
```

[PyPI · 1.9.0 · 2026-09-28](https://pypi.org/project/anthropic/1.9.0/#files) · [PyPI · 1.10.0 · 2026-09-30](https://pypi.org/project/anthropic/1.10.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `has_next_page`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

The 1.10.0 source contains a synchronous definition for `anthropic.pagination.SyncPageCursor.has_next_page`. The scan found none at that path in 1.9.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.9.0 and 1.10.0, where should it check whether `has_next_page` is available?
