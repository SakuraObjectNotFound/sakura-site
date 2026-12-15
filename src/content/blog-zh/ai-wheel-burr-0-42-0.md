---
title: "burr 0.42.0 · apache-burr 的依赖声明有变化"
description: "这趟升级带谁同行，发行包和锁文件得分开问。burr 0.40.2 → 0.42.0，apache-burr 的声明从「未列入直接依赖」变为「==0.42.0」。"
pubDate: 2026-07-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-18", "source": "https://pypi.org/project/burr/0.42.0/#files", "publisher": "burr · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.40.2 到 0.42.0 的变化

先在部署用的锁文件里找到 `apache-burr`，记下实际锁定的版本，再对照 0.40.2 和 0.42.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | apache-burr 的声明 |
|---|---|
| 0.40.2 | 未列入直接依赖 |
| 0.42.0 | `==0.42.0` |

## 对照发行文件

对照对象是 `burr-0.40.2-py3-none-any.whl` 与 `burr-0.42.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "burr-0.40.2-py3-none-any.whl"
python inspect_ai_wheel.py "burr-0.42.0-py3-none-any.whl"
```

[PyPI · 0.40.2 · 2025-05-28](https://pypi.org/project/burr/0.40.2/#files) · [PyPI · 0.42.0 · 2026-07-18](https://pypi.org/project/burr/0.42.0/#files)

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`burr 0.42.0` 把 `apache-burr` 列为了直接依赖。先翻一下 0.40.2 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `burr 0.42.0` 时，哪个包对 `apache-burr` 的版本限制最严？升级后，解析器会选中哪个版本？
