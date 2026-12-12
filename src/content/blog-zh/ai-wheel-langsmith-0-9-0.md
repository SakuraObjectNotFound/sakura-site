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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langsmith-0.8.18-py3-none-any.whl" "langsmith.anonymizer.create_secret_anonymizer"
python inspect_ai_wheel.py "langsmith-0.9.0-py3-none-any.whl" "langsmith.anonymizer.create_secret_anonymizer"
```

[PyPI · 0.8.18 · 2026-06-19](https://pypi.org/project/langsmith/0.8.18/#files) · [PyPI · 0.9.0 · 2026-06-22](https://pypi.org/project/langsmith/0.9.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会先查应用里谁引用了 `create_secret_anonymizer`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 0.8.18 和 0.9.0，你会在哪一步检查 `create_secret_anonymizer` 是否可用？
