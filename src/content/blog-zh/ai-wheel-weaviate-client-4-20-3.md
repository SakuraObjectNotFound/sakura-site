---
title: "weaviate-client 4.20.3 · authlib 的依赖声明有变化"
description: "weaviate-client 4.20.2 → 4.20.3，authlib 的声明从「<2.0.0,>=1.6.5」变为「<2.0.0,>=1.6.7」。这趟升级带谁同行，发行包和锁文件得分开问。"
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-05", "source": "https://pypi.org/project/weaviate-client/4.20.3/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.20.2 到 4.20.3 的变化

先在部署用的锁文件里找到 `authlib`，记下实际锁定的版本，再对照 4.20.2 和 4.20.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | authlib 的声明 |
|---|---|
| 4.20.2 | `<2.0.0,>=1.6.5` |
| 4.20.3 | `<2.0.0,>=1.6.7` |

## 对照发行文件

对照对象是 `weaviate_client-4.20.2-py3-none-any.whl` 与 `weaviate_client-4.20.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "weaviate_client-4.20.2-py3-none-any.whl"
python inspect_ai_wheel.py "weaviate_client-4.20.3-py3-none-any.whl"
```

[PyPI · 4.20.2 · 2026-03-04](https://pypi.org/project/weaviate-client/4.20.2/#files) · [PyPI · 4.20.3 · 2026-03-05](https://pypi.org/project/weaviate-client/4.20.3/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

取 `authlib 1.6.5` 作为边界样本。它符合 `weaviate-client 4.20.2` 的版本约束，却落在 4.20.3 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `weaviate-client 4.20.3` 的环境中，实际锁定的 `authlib` 版本同时符合 `<2.0.0,>=1.6.5` 和 `<2.0.0,>=1.6.7` 吗？如果需要回滚，哪一项会先阻止它？
