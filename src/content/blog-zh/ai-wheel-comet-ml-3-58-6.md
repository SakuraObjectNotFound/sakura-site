---
title: "comet-ml 3.58.6 · connection_upload.send_direct_s3_multipart_file 增加显式参数 multipart_options"
description: "对照 comet-ml 的 3.58.5 和 3.58.6 两份 Python 发行文件，connection_upload.send_direct_s3_multipart_file 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/comet-ml/3.58.6/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `comet_ml.connection.connection_upload.send_direct_s3_multipart_file` 的定义位置，可以看到这些差异。

- 新增形参 · `multipart_options`, `parts_pool`
- 新增无默认值项 · `multipart_options`

## 如何复核

对照对象是 `comet_ml-3.58.5-py3-none-any.whl` 与 `comet_ml-3.58.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "comet_ml-3.58.5-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
python inspect_ai_wheel.py "comet_ml-3.58.6-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
```

[PyPI · 3.58.5 · 2026-08-18](https://pypi.org/project/comet-ml/3.58.5/#files) · [PyPI · 3.58.6 · 2026-08-27](https://pypi.org/project/comet-ml/3.58.6/#files)

## 留给应用的一项回归练习

准备一份含空字段的最小文件，留存输入字节、解析后的字段和值，再做一次写回与重读。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `multipart_options` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

空字符串、缺失字段和显式空值会在哪一步失去区别？
