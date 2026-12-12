---
title: "xformers 0.0.35 · torch 的依赖声明有变化"
description: "对照 xformers 0.0.33 与 0.0.35 的发行元数据，检查 torch 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-02-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-20", "source": "https://pypi.org/project/xformers/0.0.35/#files", "publisher": "xformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.0.33 到 0.0.35 的变化

先在部署用的锁文件里找到 `torch`，记下实际锁定的版本，再对照 0.0.33 和 0.0.35 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | torch 的声明 |
|---|---|
| 0.0.33 | `==2.9.0` |
| 0.0.35 | `>=2.10` |

## 对照发行文件

对照对象是 `xformers-0.0.33-cp39-abi3-win_amd64.whl` 与 `xformers-0.0.35-py39-none-win_amd64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "xformers-0.0.33-cp39-abi3-win_amd64.whl"
python inspect_ai_wheel.py "xformers-0.0.35-py39-none-win_amd64.whl"
```

[PyPI · 0.0.33 · 2025-11-12](https://pypi.org/project/xformers/0.0.33/#files) · [PyPI · 0.0.35 · 2026-02-20](https://pypi.org/project/xformers/0.0.35/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

取 `torch 2.9` 作为边界样本。它符合 `xformers 0.0.33` 的版本约束，却落在 0.0.35 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `xformers 0.0.35` 的环境中，实际锁定的 `torch` 版本同时符合 `==2.9.0` 和 `>=2.10` 吗？如果需要回滚，哪一项会先阻止它？
