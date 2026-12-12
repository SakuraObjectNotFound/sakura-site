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

```shell
python inspect_ai_wheel.py "unstructured_client-0.42.6-py3-none-any.whl" "unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties"
python inspect_ai_wheel.py "unstructured_client-0.42.8-py3-none-any.whl" "unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties"
```

[PyPI · 0.42.6 · 2025-12-17](https://pypi.org/project/unstructured-client/0.42.6/#files) · [PyPI · 0.42.8 · 2026-01-14](https://pypi.org/project/unstructured-client/0.42.8/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `additional_properties`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

The 0.42.8 source contains a synchronous definition for `unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties`. The scan found none at that path in 0.42.6. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.42.6 and 0.42.8, where should it check whether `additional_properties` is available?
