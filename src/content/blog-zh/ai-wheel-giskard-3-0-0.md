---
title: "giskard 3.0.0 · 安装所需的 Python 版本"
description: "pip 还没请到包，先得问 Python 今年几岁。giskard 2.19.2 → 3.0.0，Requires-Python 的声明从「<3.13,>=3.9」变为「>=3.12」。"
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/giskard/3.0.0/#files", "publisher": "giskard · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.19.2 到 3.0.0 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 2.19.2 | `<3.13,>=3.9` |
| 3.0.0 | `>=3.12` |

## 对照发行文件

对照对象是 `giskard-2.19.2-py3-none-any.whl` 与 `giskard-3.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "giskard-2.19.2-py3-none-any.whl"
python inspect_ai_wheel.py "giskard-3.0.0-py3-none-any.whl"
```

[PyPI · 2.19.2 · 2026-07-06](https://pypi.org/project/giskard/2.19.2/#files) · [PyPI · 3.0.0 · 2026-08-26](https://pypi.org/project/giskard/3.0.0/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

取 `Python 3.9.0` 作为边界样本。它符合 `giskard 2.19.2` 的版本约束，却落在 3.0.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `giskard 3.0.0` 的环境中，实际锁定的 `Python` 版本同时符合 `<3.13,>=3.9` 和 `>=3.12` 吗？如果需要回滚，哪一项会先阻止它？
