---
title: "flax 0.12.3 · graph.vars_as 增加显式参数 hijax"
description: "对照 flax 的 0.12.2 和 0.12.3 两份 Python 发行文件，graph.vars_as 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-27", "source": "https://pypi.org/project/flax/0.12.3/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.12.2 到 0.12.3 的变化

从 0.12.2 升到 0.12.3 时，先看 `flax.nnx.graph.vars_as` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `hijax`, `ref`, `mutable`
- 旧版单有的形参 · `is_hijax`, `has_ref`, `is_mutable`

## 对照发行文件

对照对象是 `flax-0.12.2-py3-none-any.whl` 与 `flax-0.12.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "flax-0.12.2-py3-none-any.whl" "flax.nnx.graph.vars_as"
python inspect_ai_wheel.py "flax-0.12.3-py3-none-any.whl" "flax.nnx.graph.vars_as"
```

[PyPI · 0.12.2 · 2025-12-18](https://pypi.org/project/flax/0.12.2/#files) · [PyPI · 0.12.3 · 2026-01-27](https://pypi.org/project/flax/0.12.3/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `is_hijax`，挑一个具体的值，沿着封装层追到 `vars_as`。在 0.12.2 和 0.12.3 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

升级到 `flax 0.12.3` 时，我会先在配置字典里找 `is_hijax`。`flax.nnx.graph.vars_as` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `flax.nnx.graph.vars_as` 的参数？从 0.12.2 升到 0.12.3 后，怎样用一次测试查明 `is_hijax` 是否仍由这一层决定？
