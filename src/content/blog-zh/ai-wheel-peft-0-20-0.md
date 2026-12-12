---
title: "peft 0.20.0 · Embedding.update_layer 增加显式参数 config"
description: "对照 peft 的 0.19.1 和 0.20.0 两份 Python 发行文件，Embedding.update_layer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://pypi.org/project/peft/0.20.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.19.1 到 0.20.0 的变化

从 0.19.1 升到 0.20.0 时，先看 `peft.tuners.oft.layer.Embedding.update_layer` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `config`
- 旧版单有的形参 · `oft_block_size`, `module_dropout`, `coft`, `eps`, `block_share`, `init_weights`, `use_cayley_neumann`, `num_cayley_neumann_terms`
- 新增无默认值项 · `config`
- 旧版单有的无默认值项 · `oft_block_size`, `module_dropout`, `coft`, `eps`, `block_share`, `init_weights`, `use_cayley_neumann`, `num_cayley_neumann_terms`

## 对照发行文件

对照对象是 `peft-0.19.1-py3-none-any.whl` 与 `peft-0.20.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "peft-0.19.1-py3-none-any.whl" "peft.tuners.oft.layer.Embedding.update_layer"
python inspect_ai_wheel.py "peft-0.20.0-py3-none-any.whl" "peft.tuners.oft.layer.Embedding.update_layer"
```

[PyPI · 0.19.1 · 2026-04-16](https://pypi.org/project/peft/0.19.1/#files) · [PyPI · 0.20.0 · 2026-07-28](https://pypi.org/project/peft/0.20.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.19.1 上跑通过的 `update_layer` 调用。把原参数按 0.20.0 的签名绑定一次，查清 `config` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`peft.tuners.oft.layer.Embedding.update_layer` 在 0.20.0 要求提供 `config`，而 0.19.1 里的 `oft_block_size` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `peft.tuners.oft.layer.Embedding.update_layer` 的参数？从 0.19.1 升到 0.20.0 后，怎样用一次测试查明 `config` 是否仍由这一层决定？
