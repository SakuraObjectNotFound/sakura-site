---
title: "langchain-openai 1.5.0 · certifi 的依赖声明有变化"
description: "langchain-openai 1.4.3 → 1.5.0，certifi 的声明从「未列入直接依赖」变为「>=2024.6.2」。直接依赖改了口风，别忘了问问锁文件。"
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/langchain-openai/1.5.0/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.4.3 到 1.5.0 的变化

先在部署用的锁文件里找到 `certifi`，记下实际锁定的版本，再对照 1.4.3 和 1.5.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | certifi 的声明 |
|---|---|
| 1.4.3 | 未列入直接依赖 |
| 1.5.0 | `>=2024.6.2` |

## 对照发行文件

对照对象是 `langchain_openai-1.4.3-py3-none-any.whl` 与 `langchain_openai-1.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_openai-1.4.3-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.5.0-py3-none-any.whl"
```

[PyPI · 1.4.3 · 2026-08-10](https://pypi.org/project/langchain-openai/1.4.3/#files) · [PyPI · 1.5.0 · 2026-08-13](https://pypi.org/project/langchain-openai/1.5.0/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`langchain-openai 1.5.0` 把 `certifi` 列为了直接依赖。先翻一下 1.4.3 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `langchain-openai 1.5.0` 时，哪个包对 `certifi` 的版本限制最严？升级后，解析器会选中哪个版本？
