---
title: "spacy 3.8.13 · typer 的依赖声明有变化"
description: "spacy 3.8.11 → 3.8.13，typer 的声明从「未列入直接依赖」变为「<1.0.0,>=0.3.0」。名字眼熟也得看小字，版本条件就藏在后面。"
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/spacy/3.8.13/#files", "publisher": "spacy · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.8.11 到 3.8.13 的变化

先在部署用的锁文件里找到 `typer`，记下实际锁定的版本，再对照 3.8.11 和 3.8.13 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | typer 的声明 |
|---|---|
| 3.8.11 | 未列入直接依赖 |
| 3.8.13 | `<1.0.0,>=0.3.0` |

## 对照发行文件

对照对象是 `spacy-3.8.11-cp313-cp313-macosx_11_0_arm64.whl` 与 `spacy-3.8.13-cp313-cp313-macosx_11_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "spacy-3.8.11-cp313-cp313-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "spacy-3.8.13-cp313-cp313-macosx_11_0_arm64.whl"
```

[PyPI · 3.8.11 · 2025-11-17](https://pypi.org/project/spacy/3.8.11/#files) · [PyPI · 3.8.13 · 2026-03-23](https://pypi.org/project/spacy/3.8.13/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`spacy 3.8.13` 把 `typer` 列为了直接依赖。先翻一下 3.8.11 的锁文件，看看其他包是否早已引入它。若旧环境已经有它，这次变动还会多出一条要满足的约束。

## 思考

升级到 `spacy 3.8.13` 时，哪个包对 `typer` 的版本限制最严？升级后，解析器会选中哪个版本？
