---
title: "langchain-core 1.7.3 · certifi 的依赖声明有变化"
description: "装好的环境像张合影，直接依赖只是前排。langchain-core 1.7.2 → 1.7.3，certifi 的声明从「未列入直接依赖」变为「>=2026.10.19」。"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/langchain-core/1.7.3/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.7.2 到 1.7.3 的变化

先在部署用的锁文件里找到 `certifi`，记下实际锁定的版本，再对照 1.7.2 和 1.7.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | certifi 的声明 |
|---|---|
| 1.7.2 | 未列入直接依赖 |
| 1.7.3 | `>=2026.10.19` |

## 对照发行文件

对照对象是 `langchain_core-1.7.2-py3-none-any.whl` 与 `langchain_core-1.7.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_core-1.7.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_core-1.7.3-py3-none-any.whl"
```

[PyPI · 1.7.2 · 2026-10-29](https://pypi.org/project/langchain-core/1.7.2/#files) · [PyPI · 1.7.3 · 2026-10-29](https://pypi.org/project/langchain-core/1.7.3/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`langchain-core 1.7.3` 把 `certifi` 列为了直接依赖。先翻一下 1.7.2 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `langchain-core 1.7.3` 时，哪个包对 `certifi` 的版本限制最严？升级后，解析器会选中哪个版本？
