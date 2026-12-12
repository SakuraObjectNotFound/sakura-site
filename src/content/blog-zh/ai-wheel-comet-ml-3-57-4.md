---
title: "comet-ml 3.57.4 · ca_certs.setup_ca_certs_from_dir 的新定义"
description: "逐项比对 comet-ml 3.57.3 与 3.57.4 的 Python 源文件，本次记录定位到 ca_certs.setup_ca_certs_from_dir。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/comet-ml/3.57.4/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.57.3 到 3.57.4 的变化

在扫描到的源码中，`comet_ml.connection.ca_certs.setup_ca_certs_from_dir` 的定义出现于 3.57.4，另一份 wheel 中同一路径没有对应定义。

显式形参：`dir_path`

其中没有默认值的形参为 `dir_path`。

## 对照发行文件

对照对象是 `comet_ml-3.57.3-py3-none-any.whl` 与 `comet_ml-3.57.4-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "comet_ml-3.57.3-py3-none-any.whl" "comet_ml.connection.ca_certs.setup_ca_certs_from_dir"
python inspect_ai_wheel.py "comet_ml-3.57.4-py3-none-any.whl" "comet_ml.connection.ca_certs.setup_ca_certs_from_dir"
```

[PyPI · 3.57.3 · 2026-03-12](https://pypi.org/project/comet-ml/3.57.3/#files) · [PyPI · 3.57.4 · 2026-04-29](https://pypi.org/project/comet-ml/3.57.4/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

在 3.57.4 的源码里，`comet_ml.connection.ca_certs.setup_ca_certs_from_dir` 是同步定义。3.57.3 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 3.57.3 和 3.57.4，你会在哪一步检查 `setup_ca_certs_from_dir` 是否可用？
