---
title: "sglang 0.5.9 · Gemma3ForConditionalGeneration.prepare_attn_masks 增加显式参数 forward_batch"
description: "对照 sglang 的 0.5.8 和 0.5.9 两份 Python 发行文件，Gemma3ForConditionalGeneration.prepare_attn_masks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-23", "source": "https://pypi.org/project/sglang/0.5.9/#files", "publisher": "sglang · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.5.8 到 0.5.9 的变化

从 0.5.8 升到 0.5.9 时，先看 `sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `forward_batch`
- 旧版单有的形参 · `positions`
- 新增无默认值项 · `forward_batch`
- 旧版单有的无默认值项 · `positions`

## 对照发行文件

对照对象是 `sglang-0.5.8-py3-none-any.whl` 与 `sglang-0.5.9-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "sglang-0.5.8-py3-none-any.whl" "sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks"
python inspect_ai_wheel.py "sglang-0.5.9-py3-none-any.whl" "sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks"
```

[PyPI · 0.5.8 · 2026-01-23](https://pypi.org/project/sglang/0.5.8/#files) · [PyPI · 0.5.9 · 2026-02-23](https://pypi.org/project/sglang/0.5.9/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.5.8 上跑通过的 `prepare_attn_masks` 调用。把原参数按 0.5.9 的签名绑定一次，查清 `forward_batch` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks` 在 0.5.9 要求提供 `forward_batch`，而 0.5.8 里的 `positions` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `sglang.srt.models.gemma3_mm.Gemma3ForConditionalGeneration.prepare_attn_masks` 的参数？从 0.5.8 升到 0.5.9 后，怎样用一次测试查明 `forward_batch` 是否仍由这一层决定？
