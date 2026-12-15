---
title: "thinc 8.3.14 · 安装所需的 Python 版本"
description: "本地说能装，CI 摇摇头。先让两边的 Python 报个版本。thinc 8.3.13 → 8.3.14，Requires-Python 的声明从「<3.15,>=3.10」变为「<3.16,>=3.10」。"
pubDate: 2026-10-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-25", "source": "https://pypi.org/project/thinc/8.3.14/#files", "publisher": "thinc · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 8.3.13 到 8.3.14 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 8.3.13 | `<3.15,>=3.10` |
| 8.3.14 | `<3.16,>=3.10` |

## 对照发行文件

对照对象是 `thinc-8.3.13-cp313-cp313-macosx_11_0_arm64.whl` 与 `thinc-8.3.14-cp313-cp313-macosx_11_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "thinc-8.3.13-cp313-cp313-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "thinc-8.3.14-cp313-cp313-macosx_11_0_arm64.whl"
```

[PyPI · 8.3.13 · 2026-03-23](https://pypi.org/project/thinc/8.3.13/#files) · [PyPI · 8.3.14 · 2026-10-25](https://pypi.org/project/thinc/8.3.14/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

取 `Python 3.15.0` 作为边界样本。它符合 `thinc 8.3.14` 的版本约束，却落在 8.3.13 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `thinc 8.3.14` 的环境中，实际锁定的 `Python` 版本同时符合 `<3.15,>=3.10` 和 `<3.16,>=3.10` 吗？如果需要回滚，哪一项会先阻止它？
