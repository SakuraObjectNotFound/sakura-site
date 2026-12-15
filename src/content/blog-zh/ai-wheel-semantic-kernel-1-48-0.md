---
title: "semantic-kernel 1.48.0 · websockets 的依赖声明有变化"
description: "依赖名单重新点名，锁文件里坐着哪一版？semantic-kernel 1.47.0 → 1.48.0，websockets 的声明从「<17,>=13」变为「<18,>=13」。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://pypi.org/project/semantic-kernel/1.48.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.47.0 到 1.48.0 的变化

先在部署用的锁文件里找到 `websockets`，记下实际锁定的版本，再对照 1.47.0 和 1.48.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | websockets 的声明 |
|---|---|
| 1.47.0 | `<17,>=13` |
| 1.48.0 | `<18,>=13` |

## 对照发行文件

对照对象是 `semantic_kernel-1.47.0-py3-none-any.whl` 与 `semantic_kernel-1.48.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "semantic_kernel-1.47.0-py3-none-any.whl"
python inspect_ai_wheel.py "semantic_kernel-1.48.0-py3-none-any.whl"
```

[PyPI · 1.47.0 · 2026-11-05](https://pypi.org/project/semantic-kernel/1.47.0/#files) · [PyPI · 1.48.0 · 2026-12-08](https://pypi.org/project/semantic-kernel/1.48.0/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

取 `websockets 17` 作为边界样本。它符合 `semantic-kernel 1.48.0` 的版本约束，却落在 1.47.0 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `semantic-kernel 1.48.0` 的环境中，实际锁定的 `websockets` 版本同时符合 `<17,>=13` 和 `<18,>=13` 吗？如果需要回滚，哪一项会先阻止它？
