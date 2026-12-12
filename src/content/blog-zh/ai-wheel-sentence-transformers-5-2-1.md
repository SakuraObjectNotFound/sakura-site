---
title: "sentence-transformers 5.2.1 · numpy 的依赖声明有变化"
description: "对照 sentence-transformers 5.2.0 与 5.2.1 的发行元数据，检查 numpy 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-01-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-26", "source": "https://pypi.org/project/sentence-transformers/5.2.1/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.2.0 到 5.2.1 的变化

先在部署用的锁文件里找到 `numpy`，记下实际锁定的版本，再对照 5.2.0 和 5.2.1 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | numpy 的声明 |
|---|---|
| 5.2.0 | 未列入直接依赖 |
| 5.2.1 | 未限定版本 |

## 对照发行文件

对照对象是 `sentence_transformers-5.2.0-py3-none-any.whl` 与 `sentence_transformers-5.2.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "sentence_transformers-5.2.0-py3-none-any.whl"
python inspect_ai_wheel.py "sentence_transformers-5.2.1-py3-none-any.whl"
```

[PyPI · 5.2.0 · 2025-12-11](https://pypi.org/project/sentence-transformers/5.2.0/#files) · [PyPI · 5.2.1 · 2026-01-26](https://pypi.org/project/sentence-transformers/5.2.1/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`sentence-transformers 5.2.1` 把 `numpy` 列为了直接依赖。先翻一下 5.2.0 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `sentence-transformers 5.2.1` 时，哪个包对 `numpy` 的版本限制最严？升级后，解析器会选中哪个版本？
