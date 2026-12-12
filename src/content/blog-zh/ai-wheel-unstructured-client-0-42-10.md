---
title: "unstructured-client 0.42.10 · pypdfium2 的依赖声明有变化"
description: "对照 unstructured-client 0.42.8 与 0.42.10 的发行元数据，检查 pypdfium2 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-02-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-03", "source": "https://pypi.org/project/unstructured-client/0.42.10/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.42.8 到 0.42.10 的变化

先在部署用的锁文件里找到 `pypdfium2`，记下实际锁定的版本，再对照 0.42.8 和 0.42.10 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | pypdfium2 的声明 |
|---|---|
| 0.42.8 | 未列入直接依赖 |
| 0.42.10 | `>=5.0.0` |

## 对照发行文件

对照对象是 `unstructured_client-0.42.8-py3-none-any.whl` 与 `unstructured_client-0.42.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unstructured_client-0.42.8-py3-none-any.whl"
python inspect_ai_wheel.py "unstructured_client-0.42.10-py3-none-any.whl"
```

[PyPI · 0.42.8 · 2026-01-14](https://pypi.org/project/unstructured-client/0.42.8/#files) · [PyPI · 0.42.10 · 2026-02-03](https://pypi.org/project/unstructured-client/0.42.10/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`unstructured-client 0.42.10` 把 `pypdfium2` 列为了直接依赖。先翻一下 0.42.8 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `unstructured-client 0.42.10` 时，哪个包对 `pypdfium2` 的版本限制最严？升级后，解析器会选中哪个版本？
