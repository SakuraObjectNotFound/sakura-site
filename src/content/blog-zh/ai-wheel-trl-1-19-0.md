---
title: "trl 1.19.0 · tree_gated_delta_rule.tree_chunk_gated_delta_rule 增加显式参数 chunk"
description: "对照 trl 的 1.18.2 和 1.19.0 两份 Python 发行文件，tree_gated_delta_rule.tree_chunk_gated_delta_rule 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-25", "source": "https://pypi.org/project/trl/1.19.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.18.2 到 1.19.0 的变化

从 1.18.2 升到 1.19.0 时，先看 `trl.kernels.tree_gated_delta_rule.tree_chunk_gated_delta_rule` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `chunk`, `query`, `key`, `value`
- 旧版单有的形参 · `q`, `k`, `v`, `tree`
- 新增无默认值项 · `chunk`, `query`, `key`, `value`
- 旧版单有的无默认值项 · `q`, `k`, `v`, `tree`, `use_qk_l2norm_in_kernel`

## 对照发行文件

对照对象是 `trl-1.18.2-py3-none-any.whl` 与 `trl-1.19.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trl-1.18.2-py3-none-any.whl" "trl.kernels.tree_gated_delta_rule.tree_chunk_gated_delta_rule"
python inspect_ai_wheel.py "trl-1.19.0-py3-none-any.whl" "trl.kernels.tree_gated_delta_rule.tree_chunk_gated_delta_rule"
```

[PyPI · 1.18.2 · 2026-11-19](https://pypi.org/project/trl/1.18.2/#files) · [PyPI · 1.19.0 · 2026-11-25](https://pypi.org/project/trl/1.19.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 1.18.2 上跑通过的 `tree_chunk_gated_delta_rule` 调用。把原参数按 1.19.0 的签名绑定一次，查清 `chunk` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`trl.kernels.tree_gated_delta_rule.tree_chunk_gated_delta_rule` 在 1.19.0 要求提供 `chunk`，而 1.18.2 里的 `q` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `trl.kernels.tree_gated_delta_rule.tree_chunk_gated_delta_rule` 的参数？从 1.18.2 升到 1.19.0 后，怎样用一次测试查明 `chunk` 是否仍由这一层决定？
