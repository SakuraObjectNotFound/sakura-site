---
title: "gluonts 0.16.3 · numpy 的依赖声明有变化"
description: "gluonts 0.16.2 → 0.16.3，numpy 的声明从「<2.2,>=1.16」变为「<2.5,>=1.16」。这趟升级带谁同行，发行包和锁文件得分开问。"
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/gluonts/0.16.3/#files", "publisher": "gluonts · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.16.2 到 0.16.3 的变化

先在部署用的锁文件里找到 `numpy`，记下实际锁定的版本，再对照 0.16.2 和 0.16.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | numpy 的声明 |
|---|---|
| 0.16.2 | `<2.2,>=1.16` |
| 0.16.3 | `<2.5,>=1.16` |

## 对照发行文件

对照对象是 `gluonts-0.16.2-py3-none-any.whl` 与 `gluonts-0.16.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "gluonts-0.16.2-py3-none-any.whl"
python inspect_ai_wheel.py "gluonts-0.16.3-py3-none-any.whl"
```

[PyPI · 0.16.2 · 2025-06-27](https://pypi.org/project/gluonts/0.16.2/#files) · [PyPI · 0.16.3 · 2026-06-29](https://pypi.org/project/gluonts/0.16.3/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

取 `numpy 2.2` 作为边界样本。它符合 `gluonts 0.16.3` 的版本约束，却落在 0.16.2 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `gluonts 0.16.3` 的环境中，实际锁定的 `numpy` 版本同时符合 `<2.2,>=1.16` 和 `<2.5,>=1.16` 吗？如果需要回滚，哪一项会先阻止它？
