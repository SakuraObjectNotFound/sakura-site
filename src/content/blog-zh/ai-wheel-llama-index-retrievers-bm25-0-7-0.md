---
title: "llama-index-retrievers-bm25 0.7.0 · 安装所需的 Python 版本"
description: "llama-index-retrievers-bm25 0.6.5 → 0.7.0，Requires-Python 的声明从「<4.0,>=3.9」变为「<4.0,>=3.10」。pip 还没请到包，先得问 Python 今年几岁。"
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/llama-index-retrievers-bm25/0.7.0/#files", "publisher": "llama-index-retrievers-bm25 · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.6.5 到 0.7.0 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.6.5 | `<4.0,>=3.9` |
| 0.7.0 | `<4.0,>=3.10` |

## 对照发行文件

对照对象是 `llama_index_retrievers_bm25-0.6.5-py3-none-any.whl` 与 `llama_index_retrievers_bm25-0.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_index_retrievers_bm25-0.6.5-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_retrievers_bm25-0.7.0-py3-none-any.whl"
```

[PyPI · 0.6.5 · 2025-09-09](https://pypi.org/project/llama-index-retrievers-bm25/0.6.5/#files) · [PyPI · 0.7.0 · 2026-03-12](https://pypi.org/project/llama-index-retrievers-bm25/0.7.0/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

取 `Python 3.9.0` 作为边界样本。它符合 `llama-index-retrievers-bm25 0.6.5` 的版本约束，却落在 0.7.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `llama-index-retrievers-bm25 0.7.0` 的环境中，实际锁定的 `Python` 版本同时符合 `<4.0,>=3.9` 和 `<4.0,>=3.10` 吗？如果需要回滚，哪一项会先阻止它？
