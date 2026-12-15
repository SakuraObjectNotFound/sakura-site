---
title: "markitdown 0.1.9 · certifi 的依赖声明有变化"
description: "直接依赖改了口风，别忘了问问锁文件。markitdown 0.1.8 → 0.1.9，certifi 的声明从「未列入直接依赖」变为「>=2026.10.19」。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/markitdown/0.1.9/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.8 到 0.1.9 的变化

先在部署用的锁文件里找到 `certifi`，记下实际锁定的版本，再对照 0.1.8 和 0.1.9 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | certifi 的声明 |
|---|---|
| 0.1.8 | 未列入直接依赖 |
| 0.1.9 | `>=2026.10.19` |

## 对照发行文件

对照对象是 `markitdown-0.1.8-py3-none-any.whl` 与 `markitdown-0.1.9-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "markitdown-0.1.8-py3-none-any.whl"
python inspect_ai_wheel.py "markitdown-0.1.9-py3-none-any.whl"
```

[PyPI · 0.1.8 · 2026-09-21](https://pypi.org/project/markitdown/0.1.8/#files) · [PyPI · 0.1.9 · 2026-10-21](https://pypi.org/project/markitdown/0.1.9/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`markitdown 0.1.9` 把 `certifi` 列为了直接依赖。先翻一下 0.1.8 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `markitdown 0.1.9` 时，哪个包对 `certifi` 的版本限制最严？升级后，解析器会选中哪个版本？
