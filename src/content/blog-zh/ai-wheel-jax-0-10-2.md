---
title: "jax 0.10.2 · jaxlib 的依赖声明有变化"
description: "jax 0.10.1 → 0.10.2，jaxlib 的声明从「<=0.10.1,>=0.10.1」变为「<=0.10.2,>=0.10.1」。包管理器有自己的朋友圈，直接依赖只占一层。"
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/jax/0.10.2/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.10.1 到 0.10.2 的变化

先在部署用的锁文件里找到 `jaxlib`，记下实际锁定的版本，再对照 0.10.1 和 0.10.2 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | jaxlib 的声明 |
|---|---|
| 0.10.1 | `<=0.10.1,>=0.10.1` |
| 0.10.2 | `<=0.10.2,>=0.10.1` |

## 对照发行文件

对照对象是 `jax-0.10.1-py3-none-any.whl` 与 `jax-0.10.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "jax-0.10.1-py3-none-any.whl"
python inspect_ai_wheel.py "jax-0.10.2-py3-none-any.whl"
```

[PyPI · 0.10.1 · 2026-05-20](https://pypi.org/project/jax/0.10.1/#files) · [PyPI · 0.10.2 · 2026-06-17](https://pypi.org/project/jax/0.10.2/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

取 `jaxlib 0.10.2` 作为边界样本。它符合 `jax 0.10.2` 的版本约束，却落在 0.10.1 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `jax 0.10.2` 的环境中，实际锁定的 `jaxlib` 版本同时符合 `<=0.10.1,>=0.10.1` 和 `<=0.10.2,>=0.10.1` 吗？如果需要回滚，哪一项会先阻止它？
