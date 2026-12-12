---
title: "ragas 0.4.4 · base.llm_factory 增加显式参数 mode"
description: "对照 ragas 的 0.4.3 和 0.4.4 两份 Python 发行文件，base.llm_factory 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-14", "source": "https://pypi.org/project/ragas/0.4.4/#files", "publisher": "ragas · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.3 到 0.4.4 的变化

从 0.4.3 升到 0.4.4 时，先看 `ragas.llms.base.llm_factory` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `mode`

## 对照发行文件

对照对象是 `ragas-0.4.3-py3-none-any.whl` 与 `ragas-0.4.4-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "ragas-0.4.3-py3-none-any.whl" "ragas.llms.base.llm_factory"
python inspect_ai_wheel.py "ragas-0.4.4-py3-none-any.whl" "ragas.llms.base.llm_factory"
```

[PyPI · 0.4.3 · 2026-01-13](https://pypi.org/project/ragas/0.4.3/#files) · [PyPI · 0.4.4 · 2026-11-14](https://pypi.org/project/ragas/0.4.4/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`ragas.llms.base.llm_factory` 在 0.4.4 新增了 `mode`，并给它留了默认值。我的第一条测试会沿用 0.4.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.4.4 调用 `llm_factory` 时，省略 `mode` 会取什么值？你准备拿哪一项结果和 0.4.3 对照？
