---
title: "comet-ml 3.58.6 · connection_upload.send_direct_s3_multipart_file 增加显式参数 multipart_options"
description: "如果你手写过参数白名单，现在适合翻出来看看。connection_upload.send_direct_s3_multipart_file 在 comet-ml 3.58.6 明列了 multipart_options，3.58.5 的签名没列这一项。"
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

```shell
python inspect_ai_wheel.py "comet_ml-3.58.5-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
python inspect_ai_wheel.py "comet_ml-3.58.6-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
```

[PyPI · 3.58.5 · 2026-08-18](https://pypi.org/project/comet-ml/3.58.5/#files) · [PyPI · 3.58.6 · 2026-08-27](https://pypi.org/project/comet-ml/3.58.6/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.58.5 上跑通过的 `send_direct_s3_multipart_file` 调用。把原参数按 3.58.6 的签名绑定一次，查清 `multipart_options` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在 `comet_ml.connection.connection_upload.send_direct_s3_multipart_file` 的测试里保留一次省略 `multipart_options` 的调用。3.58.5 的签名没有要求提供它，3.58.6 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

项目中哪一层组装了传给 `comet_ml.connection.connection_upload.send_direct_s3_multipart_file` 的参数？从 3.58.5 升到 3.58.6 后，怎样用一次测试查明 `multipart_options` 是否仍由这一层决定？
