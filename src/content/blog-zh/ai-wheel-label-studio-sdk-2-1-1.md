---
title: "label-studio-sdk 2.1.1 · S3Client.create 增加显式参数 regex_filter"
description: "对照 label-studio-sdk 的 2.1.0 和 2.1.1 两份 Python 发行文件，S3Client.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-10", "source": "https://pypi.org/project/label-studio-sdk/2.1.1/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.1.0 到 2.1.1 的变化

从 2.1.0 升到 2.1.1 时，先看 `label_studio_sdk.export_storage.s3.client.S3Client.create` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `regex_filter`, `synchronizable`, `use_blob_urls`
- 新增无默认值项 · `project`

## 对照发行文件

对照对象是 `label_studio_sdk-2.1.0-py3-none-any.whl` 与 `label_studio_sdk-2.1.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.0-py3-none-any.whl" "label_studio_sdk.export_storage.s3.client.S3Client.create"
python inspect_ai_wheel.py "label_studio_sdk-2.1.1-py3-none-any.whl" "label_studio_sdk.export_storage.s3.client.S3Client.create"
```

[PyPI · 2.1.0 · 2026-07-15](https://pypi.org/project/label-studio-sdk/2.1.0/#files) · [PyPI · 2.1.1 · 2026-08-10](https://pypi.org/project/label-studio-sdk/2.1.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.1.0 上跑通过的 `create` 调用。把原参数按 2.1.1 的签名绑定一次，查清 `project` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在 `label_studio_sdk.export_storage.s3.client.S3Client.create` 的测试里保留一次省略 `project` 的调用。2.1.0 的签名没有要求提供它，2.1.1 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

项目中哪一层组装了传给 `label_studio_sdk.export_storage.s3.client.S3Client.create` 的参数？从 2.1.0 升到 2.1.1 后，怎样用一次测试查明 `project` 是否仍由这一层决定？
