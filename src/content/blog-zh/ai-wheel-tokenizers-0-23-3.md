---
title: "tokenizers 0.23.3 · huggingface-hub 的依赖声明有变化"
description: "升级前对一遍采购单，免得安装时现场换菜。tokenizers 0.23.2 → 0.23.3，huggingface-hub 的声明从「<2.0,>=0.16.4」变为「<3.0,>=0.16.4」。"
pubDate: 2026-10-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-09", "source": "https://pypi.org/project/tokenizers/0.23.3/#files", "publisher": "tokenizers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.23.2 到 0.23.3 的变化

先在部署用的锁文件里找到 `huggingface-hub`，记下实际锁定的版本，再对照 0.23.2 和 0.23.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | huggingface-hub 的声明 |
|---|---|
| 0.23.2 | `<2.0,>=0.16.4` |
| 0.23.3 | `<3.0,>=0.16.4` |

## 对照发行文件

对照对象是 `tokenizers-0.23.2-cp310-abi3-win32.whl` 与 `tokenizers-0.23.3-cp310-abi3-win32.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "tokenizers-0.23.2-cp310-abi3-win32.whl"
python inspect_ai_wheel.py "tokenizers-0.23.3-cp310-abi3-win32.whl"
```

[PyPI · 0.23.2 · 2026-09-03](https://pypi.org/project/tokenizers/0.23.2/#files) · [PyPI · 0.23.3 · 2026-10-09](https://pypi.org/project/tokenizers/0.23.3/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

取 `huggingface-hub 2.0` 作为边界样本。它符合 `tokenizers 0.23.3` 的版本约束，却落在 0.23.2 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `tokenizers 0.23.3` 的环境中，实际锁定的 `huggingface-hub` 版本同时符合 `<2.0,>=0.16.4` 和 `<3.0,>=0.16.4` 吗？如果需要回滚，哪一项会先阻止它？
