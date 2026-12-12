---
title: "comet-ml 3.58.7 · BaseApiClient.update_api_key 的新定义"
description: "逐项比对 comet-ml 3.58.6 与 3.58.7 的 Python 源文件，本次记录定位到 BaseApiClient.update_api_key。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/comet-ml/3.58.7/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`comet_ml.connection.connection_api.BaseApiClient.update_api_key` 的定义出现于 3.58.7，另一份 wheel 中同一路径没有对应定义。

显式形参：`api_key`

其中没有默认值的形参为 `api_key`.

## 如何复核

对照对象是 `comet_ml-3.58.6-py3-none-any.whl` 与 `comet_ml-3.58.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "comet_ml-3.58.6-py3-none-any.whl" "comet_ml.connection.connection_api.BaseApiClient.update_api_key"
python inspect_ai_wheel.py "comet_ml-3.58.7-py3-none-any.whl" "comet_ml.connection.connection_api.BaseApiClient.update_api_key"
```

[PyPI · 3.58.6 · 2026-08-27](https://pypi.org/project/comet-ml/3.58.6/#files) · [PyPI · 3.58.7 · 2026-09-24](https://pypi.org/project/comet-ml/3.58.7/#files)

## 留给应用的一项回归练习

准备空结果与两页结果各一份，在本地样例里记录返回条数、次序以及终止条件。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会先查应用里谁引用了 `update_api_key`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

第二页没有记录时，调用方用哪个信号决定结束？
