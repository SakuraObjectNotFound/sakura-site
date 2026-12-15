---
title: "giskard 3.0.1 · giskard-checks 的依赖声明有变化"
description: "两张配料表摊开，找出那味变了的料。giskard 3.0.0 → 3.0.1，giskard-checks 的声明从「<2,>=1.0.2」变为「<2,>=1.0.5」。"
pubDate: 2026-10-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-02", "source": "https://pypi.org/project/giskard/3.0.1/#files", "publisher": "giskard · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.0.0 到 3.0.1 的变化

先在部署用的锁文件里找到 `giskard-checks`，记下实际锁定的版本，再对照 3.0.0 和 3.0.1 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | giskard-checks 的声明 |
|---|---|
| 3.0.0 | `<2,>=1.0.2` |
| 3.0.1 | `<2,>=1.0.5` |

## 对照发行文件

对照对象是 `giskard-3.0.0-py3-none-any.whl` 与 `giskard-3.0.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "giskard-3.0.0-py3-none-any.whl"
python inspect_ai_wheel.py "giskard-3.0.1-py3-none-any.whl"
```

[PyPI · 3.0.0 · 2026-08-26](https://pypi.org/project/giskard/3.0.0/#files) · [PyPI · 3.0.1 · 2026-10-02](https://pypi.org/project/giskard/3.0.1/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

取 `giskard-checks 1.0.2` 作为边界样本。它符合 `giskard 3.0.0` 的版本约束，却落在 3.0.1 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `giskard 3.0.1` 的环境中，实际锁定的 `giskard-checks` 版本同时符合 `<2,>=1.0.2` 和 `<2,>=1.0.5` 吗？如果需要回滚，哪一项会先阻止它？
