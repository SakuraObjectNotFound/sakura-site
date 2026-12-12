---
title: "flax 0.12.6 · spmd.shard_value 增加显式参数 out_sharding"
description: "对照 flax 的 0.12.5 和 0.12.6 两份 Python 发行文件，spmd.shard_value 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-20", "source": "https://pypi.org/project/flax/0.12.6/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.12.5 到 0.12.6 的变化

从 0.12.5 升到 0.12.6 时，先看 `flax.core.spmd.shard_value` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `out_sharding`
- 旧版单有的形参 · `sharding`
- 新增无默认值项 · `out_sharding`
- 旧版单有的无默认值项 · `sharding`

## 对照发行文件

对照对象是 `flax-0.12.5-py3-none-any.whl` 与 `flax-0.12.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "flax-0.12.5-py3-none-any.whl" "flax.core.spmd.shard_value"
python inspect_ai_wheel.py "flax-0.12.6-py3-none-any.whl" "flax.core.spmd.shard_value"
```

[PyPI · 0.12.5 · 2026-03-04](https://pypi.org/project/flax/0.12.5/#files) · [PyPI · 0.12.6 · 2026-03-20](https://pypi.org/project/flax/0.12.6/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`flax.core.spmd.shard_value` 在 0.12.6 要求提供 `out_sharding`，而 0.12.5 里的 `sharding` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `flax.core.spmd.shard_value` 的参数？从 0.12.5 升到 0.12.6 后，怎样用一次测试查明 `out_sharding` 是否仍由这一层决定？
