---
title: "spacy 3.8.21 · thinc 的依赖声明有变化"
description: "这趟升级带谁同行，发行包和锁文件得分开问。spacy 3.8.18 → 3.8.21，thinc 的声明从「<8.4.0,>=8.3.12」变为「!=9.*,<10.1.0,>=8.3.12」。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/spacy/3.8.21/#files", "publisher": "spacy · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.8.18 到 3.8.21 的变化

先在部署用的锁文件里找到 `thinc`，记下实际锁定的版本，再对照 3.8.18 和 3.8.21 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | thinc 的声明 |
|---|---|
| 3.8.18 | `<8.4.0,>=8.3.12` |
| 3.8.21 | `!=9.*,<10.1.0,>=8.3.12` |

## 对照发行文件

对照对象是 `spacy-3.8.18-cp312-cp312-macosx_11_0_arm64.whl` 与 `spacy-3.8.21-cp313-cp313-win_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "spacy-3.8.18-cp312-cp312-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "spacy-3.8.21-cp313-cp313-win_arm64.whl"
```

[PyPI · 3.8.18 · 2026-10-26](https://pypi.org/project/spacy/3.8.18/#files) · [PyPI · 3.8.21 · 2026-12-09](https://pypi.org/project/spacy/3.8.21/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

取 `thinc 8.4.0` 作为边界样本。它符合 `spacy 3.8.21` 的版本约束，却落在 3.8.18 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `spacy 3.8.21` 的环境中，实际锁定的 `thinc` 版本同时符合 `<8.4.0,>=8.3.12` 和 `!=9.*,<10.1.0,>=8.3.12` 吗？如果需要回滚，哪一项会先阻止它？
