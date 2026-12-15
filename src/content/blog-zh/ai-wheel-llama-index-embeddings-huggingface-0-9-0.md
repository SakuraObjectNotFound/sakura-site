---
title: "llama-index-embeddings-huggingface 0.9.0 · 安装所需的 Python 版本"
description: "本地说能装，CI 摇摇头。先让两边的 Python 报个版本。llama-index-embeddings-huggingface 0.8.0 → 0.9.0，Requires-Python 的声明从「<4.0,>=3.10」变为「<4.0,>=3.11」。"
pubDate: 2026-11-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-14", "source": "https://pypi.org/project/llama-index-embeddings-huggingface/0.9.0/#files", "publisher": "llama-index-embeddings-huggingface · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.8.0 到 0.9.0 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.8.0 | `<4.0,>=3.10` |
| 0.9.0 | `<4.0,>=3.11` |

## 对照发行文件

对照对象是 `llama_index_embeddings_huggingface-0.8.0-py3-none-any.whl` 与 `llama_index_embeddings_huggingface-0.9.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_index_embeddings_huggingface-0.8.0-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_embeddings_huggingface-0.9.0-py3-none-any.whl"
```

[PyPI · 0.8.0 · 2026-08-31](https://pypi.org/project/llama-index-embeddings-huggingface/0.8.0/#files) · [PyPI · 0.9.0 · 2026-11-14](https://pypi.org/project/llama-index-embeddings-huggingface/0.9.0/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

取 `Python 3.10.0` 作为边界样本。它符合 `llama-index-embeddings-huggingface 0.8.0` 的版本约束，却落在 0.9.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `llama-index-embeddings-huggingface 0.9.0` 的环境中，实际锁定的 `Python` 版本同时符合 `<4.0,>=3.10` 和 `<4.0,>=3.11` 吗？如果需要回滚，哪一项会先阻止它？
