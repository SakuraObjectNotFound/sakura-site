---
title: "txtai 9.13.0 · tqdm 的依赖声明有变化"
description: "包管理器有自己的朋友圈，直接依赖只占一层。txtai 9.12.0 → 9.13.0，tqdm 的声明从「未列入直接依赖」变为「>=4.66.3」。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/txtai/9.13.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 9.12.0 到 9.13.0 的变化

先在部署用的锁文件里找到 `tqdm`，记下实际锁定的版本，再对照 9.12.0 和 9.13.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | tqdm 的声明 |
|---|---|
| 9.12.0 | 未列入直接依赖 |
| 9.13.0 | `>=4.66.3` |

## 对照发行文件

对照对象是 `txtai-9.12.0-py3-none-any.whl` 与 `txtai-9.13.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "txtai-9.12.0-py3-none-any.whl"
python inspect_ai_wheel.py "txtai-9.13.0-py3-none-any.whl"
```

[PyPI · 9.12.0 · 2026-07-30](https://pypi.org/project/txtai/9.12.0/#files) · [PyPI · 9.13.0 · 2026-08-27](https://pypi.org/project/txtai/9.13.0/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`txtai 9.13.0` 把 `tqdm` 列为了直接依赖。先翻一下 9.12.0 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `txtai 9.13.0` 时，哪个包对 `tqdm` 的版本限制最严？升级后，解析器会选中哪个版本？
