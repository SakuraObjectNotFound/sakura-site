---
title: "markitdown 0.1.8 · 安装所需的 Python 版本"
description: "对照 markitdown 0.1.7 与 0.1.8 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://pypi.org/project/markitdown/0.1.8/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.7 到 0.1.8 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.1.7 | `>=3.10` |
| 0.1.8 | `<3.15,>=3.10` |

## 对照发行文件

对照对象是 `markitdown-0.1.7-py3-none-any.whl` 与 `markitdown-0.1.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "markitdown-0.1.7-py3-none-any.whl"
python inspect_ai_wheel.py "markitdown-0.1.8-py3-none-any.whl"
```

[PyPI · 0.1.7 · 2026-07-29](https://pypi.org/project/markitdown/0.1.7/#files) · [PyPI · 0.1.8 · 2026-09-21](https://pypi.org/project/markitdown/0.1.8/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

取 `Python 3.15.0` 作为边界样本。它符合 `markitdown 0.1.7` 的版本约束，却落在 0.1.8 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `markitdown 0.1.8` 的环境中，实际锁定的 `Python` 版本同时符合 `>=3.10` 和 `<3.15,>=3.10` 吗？如果需要回滚，哪一项会先阻止它？
