---
title: "pydantic-graph 2.52.0 · anyio 的依赖声明有变化"
description: "对照 pydantic-graph 1.107.7 与 2.52.0 的发行元数据，检查 anyio 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/pydantic-graph/2.52.0/#files", "publisher": "pydantic-graph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.107.7 到 2.52.0 的变化

先在部署用的锁文件里找到 `anyio`，记下实际锁定的版本，再对照 1.107.7 和 2.52.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | anyio 的声明 |
|---|---|
| 1.107.7 | 未列入直接依赖 |
| 2.52.0 | `>=4.7.0` |

## 对照发行文件

对照对象是 `pydantic_graph-1.107.7-py3-none-any.whl` 与 `pydantic_graph-2.52.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pydantic_graph-1.107.7-py3-none-any.whl"
python inspect_ai_wheel.py "pydantic_graph-2.52.0-py3-none-any.whl"
```

[PyPI · 1.107.7 · 2026-09-30](https://pypi.org/project/pydantic-graph/1.107.7/#files) · [PyPI · 2.52.0 · 2026-09-30](https://pypi.org/project/pydantic-graph/2.52.0/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`pydantic-graph 2.52.0` 把 `anyio` 列为了直接依赖。先翻一下 1.107.7 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `pydantic-graph 2.52.0` 时，哪个包对 `anyio` 的版本限制最严？升级后，解析器会选中哪个版本？
