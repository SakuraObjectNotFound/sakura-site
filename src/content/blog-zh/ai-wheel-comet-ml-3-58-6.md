---
title: "comet-ml 3.58.6 · connection_upload.send_direct_s3_multipart_file 增加显式参数 multipart_options"
description: "对照 comet-ml 的 3.58.5 和 3.58.6 两份 Python 发行文件，connection_upload.send_direct_s3_multipart_file 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/comet-ml/3.58.6/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.58.5 到 3.58.6 的变化

从 3.58.5 升到 3.58.6 时，先看 `comet_ml.connection.connection_upload.send_direct_s3_multipart_file` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `multipart_options`, `parts_pool`
- 新增无默认值项 · `multipart_options`

## 对照发行文件

对照对象是 `comet_ml-3.58.5-py3-none-any.whl` 与 `comet_ml-3.58.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "comet_ml-3.58.5-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
python inspect_ai_wheel.py "comet_ml-3.58.6-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
```

[PyPI · 3.58.5 · 2026-08-18](https://pypi.org/project/comet-ml/3.58.5/#files) · [PyPI · 3.58.6 · 2026-08-27](https://pypi.org/project/comet-ml/3.58.6/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.58.5 上跑通过的 `send_direct_s3_multipart_file` 调用。把原参数按 3.58.6 的签名绑定一次，查清 `multipart_options` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `multipart_options` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `multipart_options`？如果拿不到这个值，调用 `send_direct_s3_multipart_file` 的流程应该在哪一步停下来？
