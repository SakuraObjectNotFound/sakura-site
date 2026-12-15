---
title: "openinference-instrumentation 0.1.51 · wrapt 的依赖声明有变化"
description: "装好的环境像张合影，直接依赖只是前排。openinference-instrumentation 0.1.50 → 0.1.51，wrapt 的声明从「<2,>=1.14.0」变为「<3,>=1.14.0」。"
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/openinference-instrumentation/0.1.51/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.50 到 0.1.51 的变化

先在部署用的锁文件里找到 `wrapt`，记下实际锁定的版本，再对照 0.1.50 和 0.1.51 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | wrapt 的声明 |
|---|---|
| 0.1.50 | `<2,>=1.14.0` |
| 0.1.51 | `<3,>=1.14.0` |

## 对照发行文件

对照对象是 `openinference_instrumentation-0.1.50-py3-none-any.whl` 与 `openinference_instrumentation-0.1.51-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.50-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.51-py3-none-any.whl"
```

[PyPI · 0.1.50 · 2026-05-11](https://pypi.org/project/openinference-instrumentation/0.1.50/#files) · [PyPI · 0.1.51 · 2026-05-14](https://pypi.org/project/openinference-instrumentation/0.1.51/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

取 `wrapt 2` 作为边界样本。它符合 `openinference-instrumentation 0.1.51` 的版本约束，却落在 0.1.50 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `openinference-instrumentation 0.1.51` 的环境中，实际锁定的 `wrapt` 版本同时符合 `<2,>=1.14.0` 和 `<3,>=1.14.0` 吗？如果需要回滚，哪一项会先阻止它？
