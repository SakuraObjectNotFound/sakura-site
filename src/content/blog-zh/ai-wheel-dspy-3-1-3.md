---
title: "dspy 3.1.3 · gepa 的依赖声明有变化"
description: "dspy 3.1.2 → 3.1.3，gepa 的声明从「==0.0.24」变为「==0.0.26」。依赖名单重新点名，锁文件里坐着哪一版？"
pubDate: 2026-02-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-05", "source": "https://pypi.org/project/dspy/3.1.3/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.1.2 到 3.1.3 的变化

先在部署用的锁文件里找到 `gepa`，记下实际锁定的版本，再对照 3.1.2 和 3.1.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | gepa 的声明 |
|---|---|
| 3.1.2 | `==0.0.24` |
| 3.1.3 | `==0.0.26` |

## 对照发行文件

对照对象是 `dspy-3.1.2-py3-none-any.whl` 与 `dspy-3.1.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dspy-3.1.2-py3-none-any.whl"
python inspect_ai_wheel.py "dspy-3.1.3-py3-none-any.whl"
```

[PyPI · 3.1.2 · 2026-01-19](https://pypi.org/project/dspy/3.1.2/#files) · [PyPI · 3.1.3 · 2026-02-05](https://pypi.org/project/dspy/3.1.3/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

取 `gepa 0.0.24` 作为边界样本。它符合 `dspy 3.1.2` 的版本约束，却落在 3.1.3 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `dspy 3.1.3` 的环境中，实际锁定的 `gepa` 版本同时符合 `==0.0.24` 和 `==0.0.26` 吗？如果需要回滚，哪一项会先阻止它？
