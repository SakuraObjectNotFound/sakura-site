---
title: "tritonclient 2.70.0 · ml-dtypes 的依赖声明有变化"
description: "tritonclient 2.69.0 → 2.70.0，ml-dtypes 的声明从「未列入直接依赖」变为「<=0.5.4」。包管理器有自己的朋友圈，直接依赖只占一层。"
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://pypi.org/project/tritonclient/2.70.0/#files", "publisher": "tritonclient · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.69.0 到 2.70.0 的变化

先在部署用的锁文件里找到 `ml-dtypes`，记下实际锁定的版本，再对照 2.69.0 和 2.70.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | ml-dtypes 的声明 |
|---|---|
| 2.69.0 | 未列入直接依赖 |
| 2.70.0 | `<=0.5.4` |

## 对照发行文件

对照对象是 `tritonclient-2.69.0-py3-none-any.whl` 与 `tritonclient-2.70.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "tritonclient-2.69.0-py3-none-any.whl"
python inspect_ai_wheel.py "tritonclient-2.70.0-py3-none-any.whl"
```

[PyPI · 2.69.0 · 2026-06-02](https://pypi.org/project/tritonclient/2.69.0/#files) · [PyPI · 2.70.0 · 2026-06-26](https://pypi.org/project/tritonclient/2.70.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`tritonclient 2.70.0` 把 `ml-dtypes` 列为了直接依赖。先翻一下 2.69.0 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `tritonclient 2.70.0` 时，哪个包对 `ml-dtypes` 的版本限制最严？升级后，解析器会选中哪个版本？
