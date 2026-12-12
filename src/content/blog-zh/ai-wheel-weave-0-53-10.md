---
title: "weave 0.53.10 · agent_signal_filters.build_signal_filter_clause 移除显式参数 conversation_col"
description: "对照 weave 的 0.53.9 和 0.53.10 两份 Python 发行文件，agent_signal_filters.build_signal_filter_clause 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/weave/0.53.10/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.53.9 到 0.53.10 的变化

从 0.53.9 升到 0.53.10 时，先看 `weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `conversation_col`

## 对照发行文件

对照对象是 `weave-0.53.9-py3-none-any.whl` 与 `weave-0.53.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "weave-0.53.9-py3-none-any.whl" "weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause"
python inspect_ai_wheel.py "weave-0.53.10-py3-none-any.whl" "weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause"
```

[PyPI · 0.53.9 · 2026-09-10](https://pypi.org/project/weave/0.53.9/#files) · [PyPI · 0.53.10 · 2026-09-24](https://pypi.org/project/weave/0.53.10/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `conversation_col`，挑一个具体的值，沿着封装层追到 `build_signal_filter_clause`。在 0.53.9 和 0.53.10 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

升级到 `weave 0.53.10` 时，我会先在配置字典里找 `conversation_col`。`weave.trace_server.query_builder.agent_signal_filters.build_signal_filter_clause` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

在 0.53.10 里重放一次 `build_signal_filter_clause` 调用，参数 `conversation_col` 最终去了哪里？把外层封装也一起查一遍。
