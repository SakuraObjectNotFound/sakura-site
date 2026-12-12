---
title: "gradio-client 2.7.2 · Endpoint.client appears in the wheel"
description: "A comparison of gradio-client 2.7.1 and 2.7.2 locates a change at Endpoint.client. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-10-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-02", "source": "https://pypi.org/project/gradio-client/2.7.2/#files", "publisher": "gradio-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "逐项比对 gradio-client 2.7.1 与 2.7.2 的 Python 源文件，本次记录定位到 Endpoint.client。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.7.1 with 2.7.2

The inspected source contains a definition for `gradio_client.client.Endpoint.client` in 2.7.2. The corresponding path in the other wheel has no matching definition.

Named parameters: `client`

Parameters with no declared default include `client`.

## Inspect both wheels

The comparison uses `gradio_client-2.7.1-py3-none-any.whl` and `gradio_client-2.7.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "gradio_client-2.7.1-py3-none-any.whl" "gradio_client.client.Endpoint.client"
python inspect_ai_wheel.py "gradio_client-2.7.2-py3-none-any.whl" "gradio_client.client.Endpoint.client"
```

[PyPI · 2.7.1 · 2026-09-18](https://pypi.org/project/gradio-client/2.7.1/#files) · [PyPI · 2.7.2 · 2026-10-02](https://pypi.org/project/gradio-client/2.7.2/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `client`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-10/)

## Reflections

The 2.7.2 source contains a synchronous definition for `gradio_client.client.Endpoint.client`. The scan found none at that path in 2.7.1. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.7.1 and 2.7.2, where should it check whether `client` is available?
