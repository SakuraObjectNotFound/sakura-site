---
title: "paddleocr 3.5.0 · paddleocr.doc2md_convert 的新定义"
description: "逐项比对 paddleocr 3.4.1 与 3.5.0 的 Python 源文件，本次记录定位到 paddleocr.doc2md_convert。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-04-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-21", "source": "https://pypi.org/project/paddleocr/3.5.0/#files", "publisher": "paddleocr · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.4.1 到 3.5.0 的变化

在扫描到的源码中，`paddleocr.doc2md_convert` 的定义出现于 3.5.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`source`

其中没有默认值的形参为 `source`。

## 对照发行文件

对照对象是 `paddleocr-3.4.1-py3-none-any.whl` 与 `paddleocr-3.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "paddleocr-3.4.1-py3-none-any.whl" "paddleocr.doc2md_convert"
python inspect_ai_wheel.py "paddleocr-3.5.0-py3-none-any.whl" "paddleocr.doc2md_convert"
```

[PyPI · 3.4.1 · 2026-04-14](https://pypi.org/project/paddleocr/3.4.1/#files) · [PyPI · 3.5.0 · 2026-04-21](https://pypi.org/project/paddleocr/3.5.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `doc2md_convert`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

在 3.5.0 的源码里，`paddleocr.doc2md_convert` 是同步定义。3.4.1 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 3.4.1 和 3.5.0，你会在哪一步检查 `doc2md_convert` 是否可用？
