---
title: "datasets 4.8.5 · table.embed_array_storage 增加显式参数 local_files"
description: "对照 datasets 的 4.8.4 和 4.8.5 两份 Python 发行文件，table.embed_array_storage 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-27", "source": "https://pypi.org/project/datasets/4.8.5/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `datasets.table.embed_array_storage` 的定义位置，可以看到这些差异。

- 新增形参 · `local_files`, `remote_files`

## 如何复核

对照对象是 `datasets-4.8.4-py3-none-any.whl` 与 `datasets-4.8.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "datasets-4.8.4-py3-none-any.whl" "datasets.table.embed_array_storage"
python inspect_ai_wheel.py "datasets-4.8.5-py3-none-any.whl" "datasets.table.embed_array_storage"
```

[PyPI · 4.8.4 · 2026-03-23](https://pypi.org/project/datasets/4.8.4/#files) · [PyPI · 4.8.5 · 2026-04-27](https://pypi.org/project/datasets/4.8.5/#files)

## 留给应用的一项回归练习

用两个近义问题查同一份三段文字，保留每个问题返回的条目编号与顺序。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `local_files` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

两个问题命中同一份材料时，哪一项结果仍可能不同？
