---
title: "torchcodec 0.10.0 · 安装所需的 Python 版本"
description: "torchcodec 0.9.1 → 0.10.0，Requires-Python 的声明从「>=3.8」变为「>=3.10」。本地说能装，CI 摇摇头。先让两边的 Python 报个版本。"
pubDate: 2026-01-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-22", "source": "https://pypi.org/project/torchcodec/0.10.0/#files", "publisher": "torchcodec · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.9.1 到 0.10.0 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.9.1 | `>=3.8` |
| 0.10.0 | `>=3.10` |

## 对照发行文件

对照对象是 `torchcodec-0.9.1-cp310-cp310-manylinux_2_28_x86_64.whl` 与 `torchcodec-0.10.0-cp310-cp310-manylinux_2_28_x86_64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "torchcodec-0.9.1-cp310-cp310-manylinux_2_28_x86_64.whl"
python inspect_ai_wheel.py "torchcodec-0.10.0-cp310-cp310-manylinux_2_28_x86_64.whl"
```

[PyPI · 0.9.1 · 2025-12-10](https://pypi.org/project/torchcodec/0.9.1/#files) · [PyPI · 0.10.0 · 2026-01-22](https://pypi.org/project/torchcodec/0.10.0/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

取 `Python 3.8.0` 作为边界样本。它符合 `torchcodec 0.9.1` 的版本约束，却落在 0.10.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `torchcodec 0.10.0` 的环境中，实际锁定的 `Python` 版本同时符合 `>=3.8` 和 `>=3.10` 吗？如果需要回滚，哪一项会先阻止它？
