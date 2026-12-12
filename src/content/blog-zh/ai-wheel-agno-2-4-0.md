---
title: "agno 2.4.0 · Mem0Tools.search_memory 增加显式参数 run_context"
description: "对照 agno 的 2.3.26 和 2.4.0 两份 Python 发行文件，Mem0Tools.search_memory 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-19", "source": "https://pypi.org/project/agno/2.4.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.3.26 到 2.4.0 的变化

从 2.3.26 升到 2.4.0 时，先看 `agno.tools.mem0.Mem0Tools.search_memory` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `run_context`
- 旧版单有的形参 · `session_state`
- 新增无默认值项 · `run_context`
- 旧版单有的无默认值项 · `session_state`

## 对照发行文件

对照对象是 `agno-2.3.26-py3-none-any.whl` 与 `agno-2.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "agno-2.3.26-py3-none-any.whl" "agno.tools.mem0.Mem0Tools.search_memory"
python inspect_ai_wheel.py "agno-2.4.0-py3-none-any.whl" "agno.tools.mem0.Mem0Tools.search_memory"
```

[PyPI · 2.3.26 · 2026-01-13](https://pypi.org/project/agno/2.3.26/#files) · [PyPI · 2.4.0 · 2026-01-19](https://pypi.org/project/agno/2.4.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.3.26 上跑通过的 `search_memory` 调用。把原参数按 2.4.0 的签名绑定一次，查清 `run_context` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`agno.tools.mem0.Mem0Tools.search_memory` 在 2.4.0 要求提供 `run_context`，而 2.3.26 里的 `session_state` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `agno.tools.mem0.Mem0Tools.search_memory` 的参数？从 2.3.26 升到 2.4.0 后，怎样用一次测试查明 `run_context` 是否仍由这一层决定？
