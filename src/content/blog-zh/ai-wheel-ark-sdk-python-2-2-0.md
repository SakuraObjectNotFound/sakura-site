---
title: "ark-sdk-python 2.2.0 · pyperclip 的依赖声明有变化"
description: "对照 ark-sdk-python 2.1.7 与 2.2.0 的发行元数据，检查 pyperclip 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/ark-sdk-python/2.2.0/#files", "publisher": "ark-sdk-python · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.1.7 到 2.2.0 的变化

先在部署用的锁文件里找到 `pyperclip`，记下实际锁定的版本，再对照 2.1.7 和 2.2.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | pyperclip 的声明 |
|---|---|
| 2.1.7 | 未列入直接依赖 |
| 2.2.0 | 未限定版本 |

## 对照发行文件

对照对象是 `ark_sdk_python-2.1.7-py3-none-any.whl` 与 `ark_sdk_python-2.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "ark_sdk_python-2.1.7-py3-none-any.whl"
python inspect_ai_wheel.py "ark_sdk_python-2.2.0-py3-none-any.whl"
```

[PyPI · 2.1.7 · 2026-10-29](https://pypi.org/project/ark-sdk-python/2.1.7/#files) · [PyPI · 2.2.0 · 2026-11-10](https://pypi.org/project/ark-sdk-python/2.2.0/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`ark-sdk-python 2.2.0` 把 `pyperclip` 列为了直接依赖。先翻一下 2.1.7 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `ark-sdk-python 2.2.0` 时，哪个包对 `pyperclip` 的版本限制最严？升级后，解析器会选中哪个版本？
