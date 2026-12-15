---
title: "spacy 3.8.17 · 安装所需的 Python 版本"
description: "安装前的小测验，容器里的 python --version 会答什么？spacy 3.8.16 → 3.8.17，Requires-Python 的声明从「<3.15,>=3.9」变为「<3.16,>=3.9」。"
pubDate: 2026-10-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-26", "source": "https://pypi.org/project/spacy/3.8.17/#files", "publisher": "spacy · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.8.16 到 3.8.17 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 3.8.16 | `<3.15,>=3.9` |
| 3.8.17 | `<3.16,>=3.9` |

## 对照发行文件

对照对象是 `spacy-3.8.16-cp312-cp312-macosx_11_0_arm64.whl` 与 `spacy-3.8.17-cp312-cp312-macosx_11_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "spacy-3.8.16-cp312-cp312-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "spacy-3.8.17-cp312-cp312-macosx_11_0_arm64.whl"
```

[PyPI · 3.8.16 · 2026-08-24](https://pypi.org/project/spacy/3.8.16/#files) · [PyPI · 3.8.17 · 2026-10-26](https://pypi.org/project/spacy/3.8.17/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

取 `Python 3.15.0` 作为边界样本。它符合 `spacy 3.8.17` 的版本约束，却落在 3.8.16 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `spacy 3.8.17` 的环境中，实际锁定的 `Python` 版本同时符合 `<3.15,>=3.9` 和 `<3.16,>=3.9` 吗？如果需要回滚，哪一项会先阻止它？
