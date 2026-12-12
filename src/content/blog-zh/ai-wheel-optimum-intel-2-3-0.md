---
title: "optimum-intel 2.3.0 · Qwen3DFlashDecoderLayer.forward 增加显式参数 block_rows"
description: "对照 optimum-intel 的 2.2.0 和 2.3.0 两份 Python 发行文件，Qwen3DFlashDecoderLayer.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/optimum-intel/2.3.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.2.0 到 2.3.0 的变化

从 2.2.0 升到 2.3.0 时，先看 `optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `block_rows`, `past_key_values`
- 旧版单有的形参 · `position_ids`, `past_key_value`, `output_attentions`, `use_cache`, `cache_position`
- 新增无默认值项 · `block_rows`

## 对照发行文件

对照对象是 `optimum_intel-2.2.0-py3-none-any.whl` 与 `optimum_intel-2.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "optimum_intel-2.2.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
python inspect_ai_wheel.py "optimum_intel-2.3.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
```

[PyPI · 2.2.0 · 2026-09-17](https://pypi.org/project/optimum-intel/2.2.0/#files) · [PyPI · 2.3.0 · 2026-11-30](https://pypi.org/project/optimum-intel/2.3.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.2.0 上跑通过的 `forward` 调用。把原参数按 2.3.0 的签名绑定一次，查清 `block_rows` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward` 在 2.3.0 要求提供 `block_rows`，而 2.2.0 里的 `position_ids` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward` 的参数？从 2.2.0 升到 2.3.0 后，怎样用一次测试查明 `block_rows` 是否仍由这一层决定？
