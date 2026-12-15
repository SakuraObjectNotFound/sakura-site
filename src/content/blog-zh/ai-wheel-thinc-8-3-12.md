---
title: "thinc 8.3.12 · confection 的依赖声明有变化"
description: "先在锁文件里找座位，再看新版的名单。thinc 8.3.11 → 8.3.12，confection 的声明从「<1.1.0,>=0.0.1」变为「<2.0.0,>=1.1.0」。"
pubDate: 2026-03-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-21", "source": "https://pypi.org/project/thinc/8.3.12/#files", "publisher": "thinc · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 8.3.11 到 8.3.12 的变化

先在部署用的锁文件里找到 `confection`，记下实际锁定的版本，再对照 8.3.11 和 8.3.12 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | confection 的声明 |
|---|---|
| 8.3.11 | `<1.1.0,>=0.0.1` |
| 8.3.12 | `<2.0.0,>=1.1.0` |

## 对照发行文件

对照对象是 `thinc-8.3.11-cp313-cp313-macosx_11_0_arm64.whl` 与 `thinc-8.3.12-cp313-cp313-macosx_11_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "thinc-8.3.11-cp313-cp313-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "thinc-8.3.12-cp313-cp313-macosx_11_0_arm64.whl"
```

[PyPI · 8.3.11 · 2026-03-20](https://pypi.org/project/thinc/8.3.11/#files) · [PyPI · 8.3.12 · 2026-03-21](https://pypi.org/project/thinc/8.3.12/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

取 `confection 0.0.1` 作为边界样本。它符合 `thinc 8.3.11` 的版本约束，却落在 8.3.12 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `thinc 8.3.12` 的环境中，实际锁定的 `confection` 版本同时符合 `<1.1.0,>=0.0.1` 和 `<2.0.0,>=1.1.0` 吗？如果需要回滚，哪一项会先阻止它？
