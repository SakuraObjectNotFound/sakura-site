---
title: "langgraph 1.2.12 · types.interrupt 增加显式参数 response_schema"
description: "从 langgraph 1.2.11 升到 1.2.12，response_schema 出现在 types.interrupt 的显式形参里。如果你手写过参数白名单，现在适合翻出来看看。"
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://pypi.org/project/langgraph/1.2.12/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.11 到 1.2.12 的变化

从 1.2.11 升到 1.2.12 时，先看 `langgraph.types.interrupt` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `response_schema`

## 对照发行文件

对照对象是 `langgraph-1.2.11-py3-none-any.whl` 与 `langgraph-1.2.12-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph-1.2.11-py3-none-any.whl" "langgraph.types.interrupt"
python inspect_ai_wheel.py "langgraph-1.2.12-py3-none-any.whl" "langgraph.types.interrupt"
```

[PyPI · 1.2.11 · 2026-08-11](https://pypi.org/project/langgraph/1.2.11/#files) · [PyPI · 1.2.12 · 2026-09-21](https://pypi.org/project/langgraph/1.2.12/#files)

## 在项目里做一次回归测试

保留一条在 1.2.11 下通过的 `interrupt` 调用，原样放到 1.2.12 里跑一遍。再按新签名给 `response_schema` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`langgraph.types.interrupt` 在 1.2.12 新增了 `response_schema`，并给它留了默认值。我的第一条测试会沿用 1.2.11 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.2.12 调用 `interrupt` 时，省略 `response_schema` 会取什么值？你准备拿哪一项结果和 1.2.11 对照？
