---
title: "tantivy 0.26.0 · 安装所需的 Python 版本"
description: "tantivy 0.25.1 → 0.26.0，Requires-Python 的声明从「>=3.9」变为「>=3.10」。开发机装得欢，镜像里的 Python 也够得着门槛吗？"
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/tantivy/0.26.0/#files", "publisher": "tantivy · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.25.1 到 0.26.0 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.25.1 | `>=3.9` |
| 0.26.0 | `>=3.10` |

## 对照发行文件

对照对象是 `tantivy-0.25.1-cp313-cp313t-win_amd64.whl` 与 `tantivy-0.26.0-cp313-cp313t-win_amd64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "tantivy-0.25.1-cp313-cp313t-win_amd64.whl"
python inspect_ai_wheel.py "tantivy-0.26.0-cp313-cp313t-win_amd64.whl"
```

[PyPI · 0.25.1 · 2025-12-02](https://pypi.org/project/tantivy/0.25.1/#files) · [PyPI · 0.26.0 · 2026-04-29](https://pypi.org/project/tantivy/0.26.0/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

取 `Python 3.9.0` 作为边界样本。它符合 `tantivy 0.25.1` 的版本约束，却落在 0.26.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `tantivy 0.26.0` 的环境中，实际锁定的 `Python` 版本同时符合 `>=3.9` 和 `>=3.10` 吗？如果需要回滚，哪一项会先阻止它？
