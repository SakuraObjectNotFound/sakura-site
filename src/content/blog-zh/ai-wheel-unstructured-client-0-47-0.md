---
title: "unstructured-client 0.47.0 · certifi 的依赖声明有变化"
description: "unstructured-client 0.46.4 → 0.47.0，certifi 的声明从「未列入直接依赖」变为「>=2026.10.19」。谁把它带进环境的？先翻发行包的直接依赖。"
pubDate: 2026-11-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-05", "source": "https://pypi.org/project/unstructured-client/0.47.0/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.46.4 到 0.47.0 的变化

先在部署用的锁文件里找到 `certifi`，记下实际锁定的版本，再对照 0.46.4 和 0.47.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | certifi 的声明 |
|---|---|
| 0.46.4 | 未列入直接依赖 |
| 0.47.0 | `>=2026.10.19` |

## 对照发行文件

对照对象是 `unstructured_client-0.46.4-py3-none-any.whl` 与 `unstructured_client-0.47.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unstructured_client-0.46.4-py3-none-any.whl"
python inspect_ai_wheel.py "unstructured_client-0.47.0-py3-none-any.whl"
```

[PyPI · 0.46.4 · 2026-10-19](https://pypi.org/project/unstructured-client/0.46.4/#files) · [PyPI · 0.47.0 · 2026-11-05](https://pypi.org/project/unstructured-client/0.47.0/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`unstructured-client 0.47.0` 把 `certifi` 列为了直接依赖。先翻一下 0.46.4 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `unstructured-client 0.47.0` 时，哪个包对 `certifi` 的版本限制最严？升级后，解析器会选中哪个版本？
