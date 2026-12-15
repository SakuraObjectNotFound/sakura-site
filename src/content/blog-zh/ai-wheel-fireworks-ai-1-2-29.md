---
title: "fireworks-ai 1.2.29 · certifi 的依赖声明有变化"
description: "先在锁文件里找座位，再看新版的名单。fireworks-ai 1.2.28 → 1.2.29，certifi 的声明从「未列入直接依赖」变为「>=2026.10.19」。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/fireworks-ai/1.2.29/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.28 到 1.2.29 的变化

先在部署用的锁文件里找到 `certifi`，记下实际锁定的版本，再对照 1.2.28 和 1.2.29 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | certifi 的声明 |
|---|---|
| 1.2.28 | 未列入直接依赖 |
| 1.2.29 | `>=2026.10.19` |

## 对照发行文件

对照对象是 `fireworks_ai-1.2.28-py3-none-any.whl` 与 `fireworks_ai-1.2.29-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.28-py3-none-any.whl"
python inspect_ai_wheel.py "fireworks_ai-1.2.29-py3-none-any.whl"
```

[PyPI · 1.2.28 · 2026-10-20](https://pypi.org/project/fireworks-ai/1.2.28/#files) · [PyPI · 1.2.29 · 2026-10-21](https://pypi.org/project/fireworks-ai/1.2.29/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`fireworks-ai 1.2.29` 把 `certifi` 列为了直接依赖。先翻一下 1.2.28 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `fireworks-ai 1.2.29` 时，哪个包对 `certifi` 的版本限制最严？升级后，解析器会选中哪个版本？
