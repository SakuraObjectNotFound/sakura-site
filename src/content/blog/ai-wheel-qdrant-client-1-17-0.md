---
title: "qdrant-client 1.17.0 · rest_uploader.upload_batch adds the named parameter update_mode"
description: "A new face on the parameter list. Can your wrapper pass it through? Compare rest_uploader.upload_batch in qdrant-client 1.16.2 and 1.17.0. The newer signature names update_mode explicitly."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/qdrant-client/1.17.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。从 qdrant-client 1.16.2 升到 1.17.0，update_mode 出现在 rest_uploader.upload_batch 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.16.2 with 1.17.0

Compare the signature of `qdrant_client.uploader.rest_uploader.upload_batch` in 1.16.2 and 1.17.0. Start with the arguments your application passes by name.

- New named parameters · `update_mode`

## Inspect both wheels

The comparison uses `qdrant_client-1.16.2-py3-none-any.whl` and `qdrant_client-1.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "qdrant_client-1.16.2-py3-none-any.whl" "qdrant_client.uploader.rest_uploader.upload_batch"
python inspect_ai_wheel.py "qdrant_client-1.17.0-py3-none-any.whl" "qdrant_client.uploader.rest_uploader.upload_batch"
```

[PyPI · 1.16.2 · 2025-12-12](https://pypi.org/project/qdrant-client/1.16.2/#files) · [PyPI · 1.17.0 · 2026-02-19](https://pypi.org/project/qdrant-client/1.17.0/#files)

## A regression check for your project

Take a working 1.16.2 call to `upload_batch` and repeat it on 1.17.0 with the same arguments. Then pass `update_mode` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.17.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`qdrant_client.uploader.rest_uploader.upload_batch` gained `update_mode` with a default in 1.17.0. I would first replay the call used in 1.16.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `upload_batch` use when you omit `update_mode` in 1.17.0? Which observable result would you compare with 1.16.2?
