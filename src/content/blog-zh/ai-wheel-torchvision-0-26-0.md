---
title: "torchvision 0.26.0 · 安装所需的 Python 版本"
description: "这个版本号值得在构建镜像里再念一遍。torchvision 0.25.0 → 0.26.0，Requires-Python 的声明从「>=3.10」变为「>=3.10,!=3.14.1」。"
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/torchvision/0.26.0/#files", "publisher": "torchvision · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.25.0 到 0.26.0 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.25.0 | `>=3.10` |
| 0.26.0 | `>=3.10,!=3.14.1` |

## 对照发行文件

对照对象是 `torchvision-0.25.0-cp313-cp313-macosx_12_0_arm64.whl` 与 `torchvision-0.26.0-cp313-cp313-macosx_12_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "torchvision-0.25.0-cp313-cp313-macosx_12_0_arm64.whl"
python inspect_ai_wheel.py "torchvision-0.26.0-cp313-cp313-macosx_12_0_arm64.whl"
```

[PyPI · 0.25.0 · 2026-01-21](https://pypi.org/project/torchvision/0.25.0/#files) · [PyPI · 0.26.0 · 2026-03-23](https://pypi.org/project/torchvision/0.26.0/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

把 `torchvision 0.26.0` 的 `Python` 声明同 0.25.0 对照，两行文字有差别。我用约束里的版本号逐个试过，这些点上没有发现判定差异。单凭这几个样例还不能断定两组约束等价。

## 思考

在你部署 `torchvision 0.26.0` 的环境中，实际锁定的 `Python` 版本同时符合 `>=3.10` 和 `>=3.10,!=3.14.1` 吗？如果需要回滚，哪一项会先阻止它？
