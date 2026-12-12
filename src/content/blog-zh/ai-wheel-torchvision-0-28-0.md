---
title: "torchvision 0.28.0 · torch 的依赖声明有变化"
description: "对照 torchvision 0.27.1 与 0.28.0 的发行元数据，检查 torch 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-07-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-08", "source": "https://pypi.org/project/torchvision/0.28.0/#files", "publisher": "torchvision · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.27.1 到 0.28.0 的变化

先在部署用的锁文件里找到 `torch`，记下实际锁定的版本，再对照 0.27.1 和 0.28.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | torch 的声明 |
|---|---|
| 0.27.1 | `==2.12.1` |
| 0.28.0 | `==2.13.0` |

## 对照发行文件

对照对象是 `torchvision-0.27.1-cp312-cp312-macosx_14_0_arm64.whl` 与 `torchvision-0.28.0-cp314-cp314t-macosx_14_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "torchvision-0.27.1-cp312-cp312-macosx_14_0_arm64.whl"
python inspect_ai_wheel.py "torchvision-0.28.0-cp314-cp314t-macosx_14_0_arm64.whl"
```

[PyPI · 0.27.1 · 2026-06-17](https://pypi.org/project/torchvision/0.27.1/#files) · [PyPI · 0.28.0 · 2026-07-08](https://pypi.org/project/torchvision/0.28.0/#files)

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

取 `torch 2.12.1` 作为边界样本。它符合 `torchvision 0.27.1` 的版本约束，却落在 0.28.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `torchvision 0.28.0` 的环境中，实际锁定的 `torch` 版本同时符合 `==2.12.1` 和 `==2.13.0` 吗？如果需要回滚，哪一项会先阻止它？
