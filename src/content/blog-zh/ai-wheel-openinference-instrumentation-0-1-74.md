---
title: "openinference-instrumentation 0.1.74 · 安装所需的 Python 版本"
description: "部署前先给解释器量个身高。openinference-instrumentation 0.1.73 → 0.1.74，Requires-Python 的声明从「<3.15,>=3.10」变为「<3.16,>=3.10」。"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/openinference-instrumentation/0.1.74/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.73 到 0.1.74 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.1.73 | `<3.15,>=3.10` |
| 0.1.74 | `<3.16,>=3.10` |

## 对照发行文件

对照对象是 `openinference_instrumentation-0.1.73-py3-none-any.whl` 与 `openinference_instrumentation-0.1.74-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.73-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.74-py3-none-any.whl"
```

[PyPI · 0.1.73 · 2026-10-29](https://pypi.org/project/openinference-instrumentation/0.1.73/#files) · [PyPI · 0.1.74 · 2026-10-29](https://pypi.org/project/openinference-instrumentation/0.1.74/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

取 `Python 3.15.0` 作为边界样本。它符合 `openinference-instrumentation 0.1.74` 的版本约束，却落在 0.1.73 的允许范围之外。这只检验表中这一项，完整安装还要看平台和其他依赖。

## 思考

在你部署 `openinference-instrumentation 0.1.74` 的环境中，实际锁定的 `Python` 版本同时符合 `<3.15,>=3.10` 和 `<3.16,>=3.10` 吗？如果需要回滚，哪一项会先阻止它？
