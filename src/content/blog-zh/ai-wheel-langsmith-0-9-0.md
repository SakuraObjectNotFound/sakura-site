---
title: "langsmith 0.9.0 · anonymizer.create_secret_anonymizer 的新定义"
description: "逐项比对 langsmith 0.8.18 与 0.9.0 的 Python 源文件，本次记录定位到 anonymizer.create_secret_anonymizer。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-22", "source": "https://pypi.org/project/langsmith/0.9.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.8.18 到 0.9.0 的变化

在扫描到的源码中，`langsmith.anonymizer.create_secret_anonymizer` 的定义出现于 0.9.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`extra_rules`, `max_depth`

## 对照发行文件

对照对象是 `langsmith-0.8.18-py3-none-any.whl` 与 `langsmith-0.9.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langsmith-0.8.18-py3-none-any.whl" "langsmith.anonymizer.create_secret_anonymizer"
python inspect_ai_wheel.py "langsmith-0.9.0-py3-none-any.whl" "langsmith.anonymizer.create_secret_anonymizer"
```

[PyPI · 0.8.18 · 2026-06-19](https://pypi.org/project/langsmith/0.8.18/#files) · [PyPI · 0.9.0 · 2026-06-22](https://pypi.org/project/langsmith/0.9.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

在 0.9.0 的源码里，`langsmith.anonymizer.create_secret_anonymizer` 是同步定义。0.8.18 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.8.18 和 0.9.0，你会在哪一步检查 `create_secret_anonymizer` 是否可用？
