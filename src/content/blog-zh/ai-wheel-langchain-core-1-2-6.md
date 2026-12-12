---
title: "langchain-core 1.2.6 · convert.tool 增加显式参数 extras"
description: "对照 langchain-core 的 0.3.81 和 1.2.6 两份 Python 发行文件，convert.tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-02", "source": "https://pypi.org/project/langchain-core/1.2.6/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.81 到 1.2.6 的变化

从 0.3.81 升到 1.2.6 时，先看 `langchain_core.tools.convert.tool` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `extras`

## 对照发行文件

对照对象是 `langchain_core-0.3.81-py3-none-any.whl` 与 `langchain_core-1.2.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_core-0.3.81-py3-none-any.whl" "langchain_core.tools.convert.tool"
python inspect_ai_wheel.py "langchain_core-1.2.6-py3-none-any.whl" "langchain_core.tools.convert.tool"
```

[PyPI · 0.3.81 · 2025-12-23](https://pypi.org/project/langchain-core/0.3.81/#files) · [PyPI · 1.2.6 · 2026-01-02](https://pypi.org/project/langchain-core/1.2.6/#files)

## 在项目里做一次回归测试

保留一条在 0.3.81 下通过的 `tool` 调用，原样放到 1.2.6 里跑一遍。再按新签名给 `extras` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`langchain_core.tools.convert.tool` 在 1.2.6 新增了 `extras`，并给它留了默认值。我的第一条测试会沿用 0.3.81 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.2.6 调用 `tool` 时，省略 `extras` 会取什么值？你准备拿哪一项结果和 0.3.81 对照？
