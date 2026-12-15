---
title: "paddleocr 3.4.0 · paddlex 的依赖声明有变化"
description: "paddleocr 3.3.3 → 3.4.0，paddlex 的声明从「<3.4.0,>=3.3.0」变为「<3.5.0,>=3.4.0」。直接依赖改了口风，别忘了问问锁文件。"
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/paddleocr/3.4.0/#files", "publisher": "paddleocr · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.3.3 到 3.4.0 的变化

先在部署用的锁文件里找到 `paddlex`，记下实际锁定的版本，再对照 3.3.3 和 3.4.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | paddlex 的声明 |
|---|---|
| 3.3.3 | `<3.4.0,>=3.3.0` |
| 3.4.0 | `<3.5.0,>=3.4.0` |

## 对照发行文件

对照对象是 `paddleocr-3.3.3-py3-none-any.whl` 与 `paddleocr-3.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "paddleocr-3.3.3-py3-none-any.whl"
python inspect_ai_wheel.py "paddleocr-3.4.0-py3-none-any.whl"
```

[PyPI · 3.3.3 · 2026-01-20](https://pypi.org/project/paddleocr/3.3.3/#files) · [PyPI · 3.4.0 · 2026-01-29](https://pypi.org/project/paddleocr/3.4.0/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

取 `paddlex 3.3.0` 作为边界样本。它符合 `paddleocr 3.3.3` 的版本约束，却落在 3.4.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `paddleocr 3.4.0` 的环境中，实际锁定的 `paddlex` 版本同时符合 `<3.4.0,>=3.3.0` 和 `<3.5.0,>=3.4.0` 吗？如果需要回滚，哪一项会先阻止它？
