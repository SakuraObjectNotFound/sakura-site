---
title: "sglang 0.5.12 · wan_repack.load_sharded_safetensors 增加显式参数 directory"
description: "对照 sglang 的 0.5.11 和 0.5.12 两份 Python 发行文件，wan_repack.load_sharded_safetensors 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-16", "source": "https://pypi.org/project/sglang/0.5.12/#files", "publisher": "sglang · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.5.11 到 0.5.12 的变化

从 0.5.11 升到 0.5.12 时，先看 `sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `directory`, `pattern`
- 旧版单有的形参 · `path`
- 新增无默认值项 · `directory`, `pattern`
- 旧版单有的无默认值项 · `path`

## 对照发行文件

对照对象是 `sglang-0.5.11-cp312-cp312-manylinux_2_34_aarch64.whl` 与 `sglang-0.5.12-cp312-cp312-manylinux_2_34_aarch64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "sglang-0.5.11-cp312-cp312-manylinux_2_34_aarch64.whl" "sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors"
python inspect_ai_wheel.py "sglang-0.5.12-cp312-cp312-manylinux_2_34_aarch64.whl" "sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors"
```

[PyPI · 0.5.11 · 2026-05-07](https://pypi.org/project/sglang/0.5.11/#files) · [PyPI · 0.5.12 · 2026-05-16](https://pypi.org/project/sglang/0.5.12/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.5.11 上跑通过的 `load_sharded_safetensors` 调用。把原参数按 0.5.12 的签名绑定一次，查清 `directory` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors` 在 0.5.12 要求提供 `directory`，而 0.5.11 里的 `path` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `sglang.multimodal_gen.tools.wan_repack.load_sharded_safetensors` 的参数？从 0.5.11 升到 0.5.12 后，怎样用一次测试查明 `directory` 是否仍由这一层决定？
