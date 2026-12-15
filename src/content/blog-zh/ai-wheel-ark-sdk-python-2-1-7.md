---
title: "ark-sdk-python 2.1.7 · openpyxl 的依赖声明有变化"
description: "ark-sdk-python 2.1.4 → 2.1.7，openpyxl 的声明从「未列入直接依赖」变为「未限定版本」。装好的环境像张合影，直接依赖只是前排。"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/ark-sdk-python/2.1.7/#files", "publisher": "ark-sdk-python · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.1.4 到 2.1.7 的变化

先在部署用的锁文件里找到 `openpyxl`，记下实际锁定的版本，再对照 2.1.4 和 2.1.7 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openpyxl 的声明 |
|---|---|
| 2.1.4 | 未列入直接依赖 |
| 2.1.7 | 未限定版本 |

## 对照发行文件

对照对象是 `ark_sdk_python-2.1.4-py3-none-any.whl` 与 `ark_sdk_python-2.1.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "ark_sdk_python-2.1.4-py3-none-any.whl"
python inspect_ai_wheel.py "ark_sdk_python-2.1.7-py3-none-any.whl"
```

[PyPI · 2.1.4 · 2025-11-16](https://pypi.org/project/ark-sdk-python/2.1.4/#files) · [PyPI · 2.1.7 · 2026-10-29](https://pypi.org/project/ark-sdk-python/2.1.7/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`ark-sdk-python 2.1.7` 把 `openpyxl` 列为了直接依赖。先翻一下 2.1.4 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `ark-sdk-python 2.1.7` 时，哪个包对 `openpyxl` 的版本限制最严？升级后，解析器会选中哪个版本？
