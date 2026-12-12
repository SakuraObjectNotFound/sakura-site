---
title: "unsloth-zoo 2026.8.17 · preference.tokenize_preference_row 增加显式参数 length_policy"
description: "对照 unsloth-zoo 的 2026.8.16 和 2026.8.17 两份 Python 发行文件，preference.tokenize_preference_row 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-01", "source": "https://pypi.org/project/unsloth-zoo/2026.8.17/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2026.8.16 到 2026.8.17 的变化

从 2026.8.16 升到 2026.8.17 时，先看 `unsloth_zoo.mlx.preference.tokenize_preference_row` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `length_policy`
- 旧版单有的形参 · `max_seq_length`
- 新增无默认值项 · `length_policy`
- 旧版单有的无默认值项 · `max_seq_length`

## 对照发行文件

对照对象是 `unsloth_zoo-2026.8.16-py3-none-any.whl` 与 `unsloth_zoo-2026.8.17-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.8.16-py3-none-any.whl" "unsloth_zoo.mlx.preference.tokenize_preference_row"
python inspect_ai_wheel.py "unsloth_zoo-2026.8.17-py3-none-any.whl" "unsloth_zoo.mlx.preference.tokenize_preference_row"
```

[PyPI · 2026.8.16 · 2026-08-27](https://pypi.org/project/unsloth-zoo/2026.8.16/#files) · [PyPI · 2026.8.17 · 2026-09-01](https://pypi.org/project/unsloth-zoo/2026.8.17/#files)

## 在项目里做一次回归测试

从测试里找一条在 2026.8.16 上跑通过的 `tokenize_preference_row` 调用。把原参数按 2026.8.17 的签名绑定一次，查清 `length_policy` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`unsloth_zoo.mlx.preference.tokenize_preference_row` 在 2026.8.17 要求提供 `length_policy`，而 2026.8.16 里的 `max_seq_length` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `unsloth_zoo.mlx.preference.tokenize_preference_row` 的参数？从 2026.8.16 升到 2026.8.17 后，怎样用一次测试查明 `length_policy` 是否仍由这一层决定？
