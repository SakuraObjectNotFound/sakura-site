---
title: "semantic-kernel 1.44.0 · server_url_validator.validate_server_url 的新定义"
description: "逐项比对 semantic-kernel 1.43.1 与 1.44.0 的 Python 源文件，本次记录定位到 server_url_validator.validate_server_url。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-07", "source": "https://pypi.org/project/semantic-kernel/1.44.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`semantic_kernel.connectors.openapi_plugin.server_url_validator.validate_server_url` 的定义出现于 1.44.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`url`, `options`, `dns_resolver`

其中没有默认值的形参为 `url`.

## 如何复核

对照对象是 `semantic_kernel-1.43.1-py3-none-any.whl` 与 `semantic_kernel-1.44.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "semantic_kernel-1.43.1-py3-none-any.whl" "semantic_kernel.connectors.openapi_plugin.server_url_validator.validate_server_url"
python inspect_ai_wheel.py "semantic_kernel-1.44.0-py3-none-any.whl" "semantic_kernel.connectors.openapi_plugin.server_url_validator.validate_server_url"
```

[PyPI · 1.43.1 · 2026-06-17](https://pypi.org/project/semantic-kernel/1.43.1/#files) · [PyPI · 1.44.0 · 2026-07-07](https://pypi.org/project/semantic-kernel/1.44.0/#files)

## 留给应用的一项回归练习

准备空结果与两页结果各一份，在本地样例里记录返回条数、次序以及终止条件。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会先查应用里谁引用了 `validate_server_url`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

第二页没有记录时，调用方用哪个信号决定结束？
