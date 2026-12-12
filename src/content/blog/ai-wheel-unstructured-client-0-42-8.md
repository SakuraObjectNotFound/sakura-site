---
title: "unstructured-client 0.42.8 · AstraDBConnectorConfig.additional_properties appears in the wheel"
description: "A comparison of unstructured-client 0.42.6 and 0.42.8 locates a change at AstraDBConnectorConfig.additional_properties. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/unstructured-client/0.42.8/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "逐项比对 unstructured-client 0.42.6 与 0.42.8 的 Python 源文件，本次记录定位到 AstraDBConnectorConfig.additional_properties。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.42.6 with 0.42.8

The inspected source contains a definition for `unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties` in 0.42.8. The corresponding path in the other wheel has no matching definition.

Named parameters: `value`

Parameters with no declared default include `value`.

## Inspect both wheels

The comparison uses `unstructured_client-0.42.6-py3-none-any.whl` and `unstructured_client-0.42.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unstructured_client-0.42.6-py3-none-any.whl" "unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties"
python inspect_ai_wheel.py "unstructured_client-0.42.8-py3-none-any.whl" "unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties"
```

[PyPI · 0.42.6 · 2025-12-17](https://pypi.org/project/unstructured-client/0.42.6/#files) · [PyPI · 0.42.8 · 2026-01-14](https://pypi.org/project/unstructured-client/0.42.8/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `additional_properties`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would look up references to `additional_properties` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 0.42.6 and 0.42.8, where should it check whether `additional_properties` is available?
