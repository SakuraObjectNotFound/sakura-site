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
---

## What changed in the distributions

The inspected source contains a definition for `gradio_client.client.Endpoint.client` in 2.7.2. The corresponding path in the other wheel has no matching definition.

Named parameters: `client`

Parameters with no declared default include `client`.

## How to check the evidence

The comparison uses `gradio_client-2.7.1-py3-none-any.whl` and `gradio_client-2.7.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "gradio_client-2.7.1-py3-none-any.whl" "gradio_client.client.Endpoint.client"
python inspect_ai_wheel.py "gradio_client-2.7.2-py3-none-any.whl" "gradio_client.client.Endpoint.client"
```

[PyPI · 2.7.1 · 2026-09-18](https://pypi.org/project/gradio-client/2.7.1/#files) · [PyPI · 2.7.2 · 2026-10-02](https://pypi.org/project/gradio-client/2.7.2/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would look up references to `client` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

How would you verify ordering when both versions receive the same records?
