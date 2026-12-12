---
title: "langgraph 1.2.11 · StateGraph.add_node 增加显式参数 trace_policy"
description: "对照 langgraph 的 1.2.10 和 1.2.11 两份 Python 发行文件，StateGraph.add_node 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-11", "source": "https://pypi.org/project/langgraph/1.2.11/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.10 到 1.2.11 的变化

从 1.2.10 升到 1.2.11 时，先看 `langgraph.graph.state.StateGraph.add_node` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `trace_policy`

## 对照发行文件

对照对象是 `langgraph-1.2.10-py3-none-any.whl` 与 `langgraph-1.2.11-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph-1.2.10-py3-none-any.whl" "langgraph.graph.state.StateGraph.add_node"
python inspect_ai_wheel.py "langgraph-1.2.11-py3-none-any.whl" "langgraph.graph.state.StateGraph.add_node"
```

[PyPI · 1.2.10 · 2026-07-28](https://pypi.org/project/langgraph/1.2.10/#files) · [PyPI · 1.2.11 · 2026-08-11](https://pypi.org/project/langgraph/1.2.11/#files)

## 在项目里做一次回归测试

保留一条在 1.2.10 下通过的 `add_node` 调用，原样放到 1.2.11 里跑一遍。再按新签名给 `trace_policy` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`langgraph.graph.state.StateGraph.add_node` 在 1.2.11 新增了 `trace_policy`，并给它留了默认值。我的第一条测试会沿用 1.2.10 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.2.11 调用 `add_node` 时，省略 `trace_policy` 会取什么值？你准备拿哪一项结果和 1.2.10 对照？
