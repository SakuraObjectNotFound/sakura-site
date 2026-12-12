---
title: "flax 0.12.10 · GetVariable.transpose 增加显式参数 accum"
description: "对照 flax 的 0.12.9 和 0.12.10 两份 Python 发行文件，GetVariable.transpose 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/flax/0.12.10/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.12.9 到 0.12.10 的变化

从 0.12.9 升到 0.12.10 时，先看 `flax.nnx.variablelib.GetVariable.transpose` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `accum`
- 旧版单有的形参 · `_`, `hijax_var`, `treedef`, `avals`, `var_type`
- 新增无默认值项 · `accum`
- 旧版单有的无默认值项 · `_`, `hijax_var`, `treedef`, `avals`, `var_type`

## 对照发行文件

对照对象是 `flax-0.12.9-py3-none-any.whl` 与 `flax-0.12.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "flax-0.12.9-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.transpose"
python inspect_ai_wheel.py "flax-0.12.10-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.transpose"
```

[PyPI · 0.12.9 · 2026-08-18](https://pypi.org/project/flax/0.12.9/#files) · [PyPI · 0.12.10 · 2026-09-24](https://pypi.org/project/flax/0.12.10/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`flax.nnx.variablelib.GetVariable.transpose` 在 0.12.10 要求提供 `accum`，而 0.12.9 里的 `_` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `flax.nnx.variablelib.GetVariable.transpose` 的参数？从 0.12.9 升到 0.12.10 后，怎样用一次测试查明 `accum` 是否仍由这一层决定？
