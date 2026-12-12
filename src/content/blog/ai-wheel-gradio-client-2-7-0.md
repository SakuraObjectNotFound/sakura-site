---
title: "gradio-client 2.7.0 · utils.encode_file_path appears in the wheel"
description: "A comparison of gradio-client 2.6.1 and 2.7.0 locates a change at utils.encode_file_path. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-11", "source": "https://pypi.org/project/gradio-client/2.7.0/#files", "publisher": "gradio-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "逐项比对 gradio-client 2.6.1 与 2.7.0 的 Python 源文件，本次记录定位到 utils.encode_file_path。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.6.1 with 2.7.0

The inspected source contains a definition for `gradio_client.utils.encode_file_path` in 2.7.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `path`

Parameters with no declared default include `path`.

## Inspect both wheels

The comparison uses `gradio_client-2.6.1-py3-none-any.whl` and `gradio_client-2.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "gradio_client-2.6.1-py3-none-any.whl" "gradio_client.utils.encode_file_path"
python inspect_ai_wheel.py "gradio_client-2.7.0-py3-none-any.whl" "gradio_client.utils.encode_file_path"
```

[PyPI · 2.6.1 · 2026-08-24](https://pypi.org/project/gradio-client/2.6.1/#files) · [PyPI · 2.7.0 · 2026-09-11](https://pypi.org/project/gradio-client/2.7.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `encode_file_path`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `encode_file_path` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.6.1 and 2.7.0, where should it check whether `encode_file_path` is available?
