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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.0-py3-none-any.whl" "label_studio_sdk.export_storage.s3.client.S3Client.create"
python inspect_ai_wheel.py "label_studio_sdk-2.1.1-py3-none-any.whl" "label_studio_sdk.export_storage.s3.client.S3Client.create"
```

[PyPI · 2.1.0 · 2026-07-15](https://pypi.org/project/label-studio-sdk/2.1.0/#files) · [PyPI · 2.1.1 · 2026-08-10](https://pypi.org/project/label-studio-sdk/2.1.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.1.0 上跑通过的 `create` 调用。把原参数按 2.1.1 的签名绑定一次，查清 `project` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `regex_filter` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `project`？如果拿不到这个值，调用 `create` 的流程应该在哪一步停下来？
