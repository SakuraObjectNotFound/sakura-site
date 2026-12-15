---
title: "unsloth-zoo 2026.3.1 · 安装所需的 Python 版本"
description: "unsloth-zoo 2026.2.1 → 2026.3.1，Requires-Python 的声明从「<3.14,>=3.9」变为「<3.15,>=3.9」。轮子到了，先看看车轴配不配。"
pubDate: 2026-03-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-03", "source": "https://pypi.org/project/unsloth-zoo/2026.3.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2026.2.1 到 2026.3.1 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 2026.2.1 | `<3.14,>=3.9` |
| 2026.3.1 | `<3.15,>=3.9` |

## 对照发行文件

对照对象是 `unsloth_zoo-2026.2.1-py3-none-any.whl` 与 `unsloth_zoo-2026.3.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.2.1-py3-none-any.whl"
python inspect_ai_wheel.py "unsloth_zoo-2026.3.1-py3-none-any.whl"
```

[PyPI · 2026.2.1 · 2026-02-10](https://pypi.org/project/unsloth-zoo/2026.2.1/#files) · [PyPI · 2026.3.1 · 2026-03-03](https://pypi.org/project/unsloth-zoo/2026.3.1/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

取 `Python 3.14.0` 作为边界样本。它符合 `unsloth-zoo 2026.3.1` 的版本约束，却落在 2026.2.1 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `unsloth-zoo 2026.3.1` 的环境中，实际锁定的 `Python` 版本同时符合 `<3.14,>=3.9` 和 `<3.15,>=3.9` 吗？如果需要回滚，哪一项会先阻止它？
