---
title: "markitdown 0.1.7 · omml.get_char 的新定义"
description: "逐项比对 markitdown 0.1.6 与 0.1.7 的 Python 源文件，本次记录定位到 omml.get_char。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/markitdown/0.1.7/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.6 到 0.1.7 的变化

在扫描到的源码中，`markitdown.converter_utils.docx.math.omml.get_char` 的定义出现于 0.1.7，另一份 wheel 中同一路径没有对应定义。

显式形参：`key`, `default`, `store`

其中没有默认值的形参为 `key`。

## 对照发行文件

对照对象是 `markitdown-0.1.6-py3-none-any.whl` 与 `markitdown-0.1.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "markitdown-0.1.6-py3-none-any.whl" "markitdown.converter_utils.docx.math.omml.get_char"
python inspect_ai_wheel.py "markitdown-0.1.7-py3-none-any.whl" "markitdown.converter_utils.docx.math.omml.get_char"
```

[PyPI · 0.1.6 · 2026-05-26](https://pypi.org/project/markitdown/0.1.6/#files) · [PyPI · 0.1.7 · 2026-07-29](https://pypi.org/project/markitdown/0.1.7/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `get_char`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

在 0.1.7 的源码里，`markitdown.converter_utils.docx.math.omml.get_char` 是同步定义。0.1.6 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.1.6 和 0.1.7，你会在哪一步检查 `get_char` 是否可用？
