---
title: "haystack-ai 3.6.0 · pydantic-core 的依赖声明有变化"
description: "对照 haystack-ai 3.5.0 与 3.6.0 的发行元数据，检查 pydantic-core 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/haystack-ai/3.6.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.5.0 到 3.6.0 的变化

先在部署用的锁文件里找到 `pydantic-core`，记下实际锁定的版本，再对照 3.5.0 和 3.6.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | pydantic-core 的声明 |
|---|---|
| 3.5.0 | 未列入直接依赖 |
| 3.6.0 | 未限定版本 |

## 对照发行文件

对照对象是 `haystack_ai-3.5.0-py3-none-any.whl` 与 `haystack_ai-3.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "haystack_ai-3.5.0-py3-none-any.whl"
python inspect_ai_wheel.py "haystack_ai-3.6.0-py3-none-any.whl"
```

[PyPI · 3.5.0 · 2026-11-10](https://pypi.org/project/haystack-ai/3.5.0/#files) · [PyPI · 3.6.0 · 2026-12-10](https://pypi.org/project/haystack-ai/3.6.0/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`haystack-ai 3.6.0` 把 `pydantic-core` 列为了直接依赖。先翻一下 3.5.0 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `haystack-ai 3.6.0` 时，哪个包对 `pydantic-core` 的版本限制最严？升级后，解析器会选中哪个版本？
