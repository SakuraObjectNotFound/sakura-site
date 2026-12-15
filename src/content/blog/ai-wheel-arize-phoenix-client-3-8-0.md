---
title: "arize-phoenix-client 3.8.0 · Secrets.upsert_or_delete appears in the wheel"
description: "An old map might leave this stop off the route. arize-phoenix-client 3.8.0 defines Secrets.upsert_or_delete. The same path in 3.7.0 has no matching definition."
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://pypi.org/project/arize-phoenix-client/3.8.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "拿旧版当地图，这一站可能找不到。arize-phoenix-client 3.7.0 → 3.8.0，新版源码里找到了 Secrets.upsert_or_delete，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 3.7.0 with 3.8.0

The inspected source contains a definition for `phoenix.client.resources.secrets.Secrets.upsert_or_delete` in 3.8.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `secrets`

Parameters with no declared default include `secrets`.

## Inspect both wheels

The comparison uses `arize_phoenix_client-3.7.0-py3-none-any.whl` and `arize_phoenix_client-3.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-3.7.0-py3-none-any.whl" "phoenix.client.resources.secrets.Secrets.upsert_or_delete"
python inspect_ai_wheel.py "arize_phoenix_client-3.8.0-py3-none-any.whl" "phoenix.client.resources.secrets.Secrets.upsert_or_delete"
```

[PyPI · 3.7.0 · 2026-11-05](https://pypi.org/project/arize-phoenix-client/3.7.0/#files) · [PyPI · 3.8.0 · 2026-11-23](https://pypi.org/project/arize-phoenix-client/3.8.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `upsert_or_delete`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-11/)

## Reflections

The 3.8.0 source contains a synchronous definition for `phoenix.client.resources.secrets.Secrets.upsert_or_delete`. The scan found none at that path in 3.7.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 3.7.0 and 3.8.0, where should it check whether `upsert_or_delete` is available?
