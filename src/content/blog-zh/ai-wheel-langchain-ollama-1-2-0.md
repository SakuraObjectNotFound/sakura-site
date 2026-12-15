---
title: "langchain-ollama 1.2.0 · 安装所需的 Python 版本"
description: "这个版本号值得在构建镜像里再念一遍。langchain-ollama 1.1.0 → 1.2.0，Requires-Python 的声明从「<4.0.0,>=3.10.0」变为「<4.0.0,>=3.11.0」。"
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://pypi.org/project/langchain-ollama/1.2.0/#files", "publisher": "langchain-ollama · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.1.0 到 1.2.0 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 1.1.0 | `<4.0.0,>=3.10.0` |
| 1.2.0 | `<4.0.0,>=3.11.0` |

## 对照发行文件

对照对象是 `langchain_ollama-1.1.0-py3-none-any.whl` 与 `langchain_ollama-1.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_ollama-1.1.0-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_ollama-1.2.0-py3-none-any.whl"
```

[PyPI · 1.1.0 · 2026-04-07](https://pypi.org/project/langchain-ollama/1.1.0/#files) · [PyPI · 1.2.0 · 2026-11-23](https://pypi.org/project/langchain-ollama/1.2.0/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

取 `Python 3.10.0` 作为边界样本。它符合 `langchain-ollama 1.1.0` 的版本约束，却落在 1.2.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `langchain-ollama 1.2.0` 的环境中，实际锁定的 `Python` 版本同时符合 `<4.0.0,>=3.10.0` 和 `<4.0.0,>=3.11.0` 吗？如果需要回滚，哪一项会先阻止它？
