---
title: "optimum-intel 2.3.0 · Qwen3DFlashDecoderLayer.forward 增加显式参数 block_rows"
description: "对照 optimum-intel 的 2.2.0 和 2.3.0 两份 Python 发行文件，Qwen3DFlashDecoderLayer.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/optimum-intel/2.3.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward` 的定义位置，可以看到这些差异。

- 新增形参 · `block_rows`, `past_key_values`
- 旧版单有的形参 · `position_ids`, `past_key_value`, `output_attentions`, `use_cache`, `cache_position`
- 新增无默认值项 · `block_rows`

## 如何复核

对照对象是 `optimum_intel-2.2.0-py3-none-any.whl` 与 `optimum_intel-2.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "optimum_intel-2.2.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
python inspect_ai_wheel.py "optimum_intel-2.3.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
```

[PyPI · 2.2.0 · 2026-09-17](https://pypi.org/project/optimum-intel/2.2.0/#files) · [PyPI · 2.3.0 · 2026-11-30](https://pypi.org/project/optimum-intel/2.3.0/#files)

## 留给应用的一项回归练习

给同一输入保留空字符串、带重音字符和末尾有空格三个变体，比较长度以及一次完整往返后的值。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `block_rows` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

哪个样例最容易在展示时看起来相同，却在逐字符比较时有差别？
