---
title: "langgraph-checkpoint-sqlite 3.2.0 · 安装所需的 Python 版本"
description: "对照 langgraph-checkpoint-sqlite 3.1.3 与 3.2.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/langgraph-checkpoint-sqlite/3.2.0/#files", "publisher": "langgraph-checkpoint-sqlite · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.1.3 到 3.2.0 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 3.1.3 | `>=3.10` |
| 3.2.0 | `>=3.11` |

## 对照发行文件

对照对象是 `langgraph_checkpoint_sqlite-3.1.3-py3-none-any.whl` 与 `langgraph_checkpoint_sqlite-3.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.1.3-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_checkpoint_sqlite-3.2.0-py3-none-any.whl"
```

[PyPI · 3.1.3 · 2026-10-30](https://pypi.org/project/langgraph-checkpoint-sqlite/3.1.3/#files) · [PyPI · 3.2.0 · 2026-12-10](https://pypi.org/project/langgraph-checkpoint-sqlite/3.2.0/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

取 `Python 3.10.0` 作为边界样本。它符合 `langgraph-checkpoint-sqlite 3.1.3` 的版本约束，却落在 3.2.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langgraph-checkpoint-sqlite 3.2.0` 的环境中，实际锁定的 `Python` 版本同时符合 `>=3.10` 和 `>=3.11` 吗？如果需要回滚，哪一项会先阻止它？
