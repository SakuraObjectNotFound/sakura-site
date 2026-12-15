---
title: "langchain 1.2.11 · 安装所需的 Python 版本"
description: "升级清单上，别漏了那位负责念清单的解释器。langchain 0.3.28 → 1.2.11，Requires-Python 的声明从「<4.0.0,>=3.9.0」变为「<4.0.0,>=3.10.0」。"
pubDate: 2026-03-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-10", "source": "https://pypi.org/project/langchain/1.2.11/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.28 到 1.2.11 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.3.28 | `<4.0.0,>=3.9.0` |
| 1.2.11 | `<4.0.0,>=3.10.0` |

## 对照发行文件

对照对象是 `langchain-0.3.28-py3-none-any.whl` 与 `langchain-1.2.11-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain-0.3.28-py3-none-any.whl"
python inspect_ai_wheel.py "langchain-1.2.11-py3-none-any.whl"
```

[PyPI · 0.3.28 · 2026-03-06](https://pypi.org/project/langchain/0.3.28/#files) · [PyPI · 1.2.11 · 2026-03-10](https://pypi.org/project/langchain/1.2.11/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

取 `Python 3.9.0` 作为边界样本。它符合 `langchain 0.3.28` 的版本约束，却落在 1.2.11 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain 1.2.11` 的环境中，实际锁定的 `Python` 版本同时符合 `<4.0.0,>=3.9.0` 和 `<4.0.0,>=3.10.0` 吗？如果需要回滚，哪一项会先阻止它？
