---
title: "unstructured-client 0.42.8 · AstraDBConnectorConfig.additional_properties 的新定义"
description: "逐项比对 unstructured-client 0.42.6 与 0.42.8 的 Python 源文件，本次记录定位到 AstraDBConnectorConfig.additional_properties。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/unstructured-client/0.42.8/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.42.6 到 0.42.8 的变化

在扫描到的源码中，`unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties` 的定义出现于 0.42.8，另一份 wheel 中同一路径没有对应定义。

显式形参：`value`

其中没有默认值的形参为 `value`。

## 对照发行文件

对照对象是 `unstructured_client-0.42.6-py3-none-any.whl` 与 `unstructured_client-0.42.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unstructured_client-0.42.6-py3-none-any.whl" "unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties"
python inspect_ai_wheel.py "unstructured_client-0.42.8-py3-none-any.whl" "unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties"
```

[PyPI · 0.42.6 · 2025-12-17](https://pypi.org/project/unstructured-client/0.42.6/#files) · [PyPI · 0.42.8 · 2026-01-14](https://pypi.org/project/unstructured-client/0.42.8/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `additional_properties`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

在 0.42.8 的源码里，`unstructured_client.models.shared.astradbconnectorconfig.AstraDBConnectorConfig.additional_properties` 是同步定义。0.42.6 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.42.6 和 0.42.8，你会在哪一步检查 `additional_properties` 是否可用？
