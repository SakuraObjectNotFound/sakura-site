---
title: "semantic-kernel 1.44.0 · server_url_validator.validate_server_url appears in the wheel"
description: "A comparison of semantic-kernel 1.43.1 and 1.44.0 locates a change at server_url_validator.validate_server_url. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-07", "source": "https://pypi.org/project/semantic-kernel/1.44.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 semantic-kernel 1.43.1 与 1.44.0 的 Python 源文件，本次记录定位到 server_url_validator.validate_server_url。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.43.1 with 1.44.0

The inspected source contains a definition for `semantic_kernel.connectors.openapi_plugin.server_url_validator.validate_server_url` in 1.44.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `url`, `options`, `dns_resolver`

Parameters with no declared default include `url`.

## Inspect both wheels

The comparison uses `semantic_kernel-1.43.1-py3-none-any.whl` and `semantic_kernel-1.44.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.43.1-py3-none-any.whl" "semantic_kernel.connectors.openapi_plugin.server_url_validator.validate_server_url"
python inspect_ai_wheel.py "semantic_kernel-1.44.0-py3-none-any.whl" "semantic_kernel.connectors.openapi_plugin.server_url_validator.validate_server_url"
```

[PyPI · 1.43.1 · 2026-06-17](https://pypi.org/project/semantic-kernel/1.43.1/#files) · [PyPI · 1.44.0 · 2026-07-07](https://pypi.org/project/semantic-kernel/1.44.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `validate_server_url`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would look up references to `validate_server_url` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.43.1 and 1.44.0, where should it check whether `validate_server_url` is available?
