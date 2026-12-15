---
title: "semantic-kernel 1.42.0 · pydantic 的依赖声明有变化"
description: "semantic-kernel 1.41.3 → 1.42.0，pydantic 的声明从「!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0」变为「!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.14,>=2.0」。谁把它带进环境的？先翻发行包的直接依赖。"
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/semantic-kernel/1.42.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.41.3 到 1.42.0 的变化

先在部署用的锁文件里找到 `pydantic`，记下实际锁定的版本，再对照 1.41.3 和 1.42.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | pydantic 的声明 |
|---|---|
| 1.41.3 | `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0` |
| 1.42.0 | `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.14,>=2.0` |

## 对照发行文件

对照对象是 `semantic_kernel-1.41.3-py3-none-any.whl` 与 `semantic_kernel-1.42.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "semantic_kernel-1.41.3-py3-none-any.whl"
python inspect_ai_wheel.py "semantic_kernel-1.42.0-py3-none-any.whl"
```

[PyPI · 1.41.3 · 2026-04-28](https://pypi.org/project/semantic-kernel/1.41.3/#files) · [PyPI · 1.42.0 · 2026-05-14](https://pypi.org/project/semantic-kernel/1.42.0/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

取 `pydantic 2.13` 作为边界样本。它符合 `semantic-kernel 1.42.0` 的版本约束，却落在 1.41.3 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `semantic-kernel 1.42.0` 的环境中，实际锁定的 `pydantic` 版本同时符合 `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0` 和 `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.14,>=2.0` 吗？如果需要回滚，哪一项会先阻止它？
