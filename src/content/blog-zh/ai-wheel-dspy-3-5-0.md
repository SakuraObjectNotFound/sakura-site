---
title: "dspy 3.5.0 · execution.prepare 增加显式参数 options"
description: "对照 dspy 的 3.4.1 和 3.5.0 两份 Python 发行文件，execution.prepare 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/dspy/3.5.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.4.1 到 3.5.0 的变化

从 3.4.1 升到 3.5.0 时，先看 `dspy.clients.execution.prepare` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `options`, `cache`, `rollout_id`
- 旧版单有的形参 · `messages`, `kwargs`, `direct`
- 新增无默认值项 · `options`
- 旧版单有的无默认值项 · `messages`, `kwargs`

## 对照发行文件

对照对象是 `dspy-3.4.1-py3-none-any.whl` 与 `dspy-3.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dspy-3.4.1-py3-none-any.whl" "dspy.clients.execution.prepare"
python inspect_ai_wheel.py "dspy-3.5.0-py3-none-any.whl" "dspy.clients.execution.prepare"
```

[PyPI · 3.4.1 · 2026-10-12](https://pypi.org/project/dspy/3.4.1/#files) · [PyPI · 3.5.0 · 2026-11-10](https://pypi.org/project/dspy/3.5.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.4.1 上跑通过的 `prepare` 调用。把原参数按 3.5.0 的签名绑定一次，查清 `options` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`dspy.clients.execution.prepare` 在 3.5.0 要求提供 `options`，而 3.4.1 里的 `messages` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `dspy.clients.execution.prepare` 的参数？从 3.4.1 升到 3.5.0 后，怎样用一次测试查明 `options` 是否仍由这一层决定？
