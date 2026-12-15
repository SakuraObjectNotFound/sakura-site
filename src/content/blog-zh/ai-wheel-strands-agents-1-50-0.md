---
title: "strands-agents 1.50.0 · httpx 的依赖声明有变化"
description: "strands-agents 1.48.0 → 1.50.0，httpx 的声明从「未列入直接依赖」变为「<1.0.0,>=0.28.1」。依赖名单重新点名，锁文件里坐着哪一版？"
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://pypi.org/project/strands-agents/1.50.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.48.0 到 1.50.0 的变化

先在部署用的锁文件里找到 `httpx`，记下实际锁定的版本，再对照 1.48.0 和 1.50.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | httpx 的声明 |
|---|---|
| 1.48.0 | 未列入直接依赖 |
| 1.50.0 | `<1.0.0,>=0.28.1` |

## 对照发行文件

对照对象是 `strands_agents-1.48.0-py3-none-any.whl` 与 `strands_agents-1.50.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "strands_agents-1.48.0-py3-none-any.whl"
python inspect_ai_wheel.py "strands_agents-1.50.0-py3-none-any.whl"
```

[PyPI · 1.48.0 · 2026-07-17](https://pypi.org/project/strands-agents/1.48.0/#files) · [PyPI · 1.50.0 · 2026-07-24](https://pypi.org/project/strands-agents/1.50.0/#files)

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`strands-agents 1.50.0` 把 `httpx` 列为了直接依赖。先翻一下 1.48.0 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `strands-agents 1.50.0` 时，哪个包对 `httpx` 的版本限制最严？升级后，解析器会选中哪个版本？
