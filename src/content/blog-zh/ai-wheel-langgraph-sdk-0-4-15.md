---
title: "langgraph-sdk 0.4.15 · 安装所需的 Python 版本"
description: "本地说能装，CI 摇摇头。先让两边的 Python 报个版本。langgraph-sdk 0.4.14 → 0.4.15，Requires-Python 的声明从「>=3.10」变为「>=3.11」。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/langgraph-sdk/0.4.15/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.14 到 0.4.15 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.4.14 | `>=3.10` |
| 0.4.15 | `>=3.11` |

## 对照发行文件

对照对象是 `langgraph_sdk-0.4.14-py3-none-any.whl` 与 `langgraph_sdk-0.4.15-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.4.14-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_sdk-0.4.15-py3-none-any.whl"
```

[PyPI · 0.4.14 · 2026-11-06](https://pypi.org/project/langgraph-sdk/0.4.14/#files) · [PyPI · 0.4.15 · 2026-12-10](https://pypi.org/project/langgraph-sdk/0.4.15/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

取 `Python 3.10.0` 作为边界样本。它符合 `langgraph-sdk 0.4.14` 的版本约束，却落在 0.4.15 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langgraph-sdk 0.4.15` 的环境中，实际锁定的 `Python` 版本同时符合 `>=3.10` 和 `>=3.11` 吗？如果需要回滚，哪一项会先阻止它？
