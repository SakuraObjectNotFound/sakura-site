---
title: "langgraph-sdk 0.4.0 · websockets 的依赖声明有变化"
description: "langgraph-sdk 0.3.15 → 0.4.0，websockets 的声明从「未列入直接依赖」变为「<16,>=14」。谁把它带进环境的？先翻发行包的直接依赖。"
pubDate: 2026-05-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-28", "source": "https://pypi.org/project/langgraph-sdk/0.4.0/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.15 到 0.4.0 的变化

先在部署用的锁文件里找到 `websockets`，记下实际锁定的版本，再对照 0.3.15 和 0.4.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | websockets 的声明 |
|---|---|
| 0.3.15 | 未列入直接依赖 |
| 0.4.0 | `<16,>=14` |

## 对照发行文件

对照对象是 `langgraph_sdk-0.3.15-py3-none-any.whl` 与 `langgraph_sdk-0.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.3.15-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_sdk-0.4.0-py3-none-any.whl"
```

[PyPI · 0.3.15 · 2026-05-22](https://pypi.org/project/langgraph-sdk/0.3.15/#files) · [PyPI · 0.4.0 · 2026-05-28](https://pypi.org/project/langgraph-sdk/0.4.0/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`langgraph-sdk 0.4.0` 把 `websockets` 列为了直接依赖。先翻一下 0.3.15 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `langgraph-sdk 0.4.0` 时，哪个包对 `websockets` 的版本限制最严？升级后，解析器会选中哪个版本？
