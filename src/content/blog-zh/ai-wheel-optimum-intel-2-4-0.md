---
title: "optimum-intel 2.4.0 · Qwen3DFlashDecoderLayer.forward 增加显式参数 block_tap_masks"
description: "对照 optimum-intel 的 2.3.0 和 2.4.0 两份 Python 发行文件，Qwen3DFlashDecoderLayer.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/optimum-intel/2.4.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.3.0 到 2.4.0 的变化

从 2.3.0 升到 2.4.0 时，先看 `optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `block_tap_masks`

## 对照发行文件

对照对象是 `optimum_intel-2.3.0-py3-none-any.whl` 与 `optimum_intel-2.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "optimum_intel-2.3.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
python inspect_ai_wheel.py "optimum_intel-2.4.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
```

[PyPI · 2.3.0 · 2026-11-30](https://pypi.org/project/optimum-intel/2.3.0/#files) · [PyPI · 2.4.0 · 2026-12-09](https://pypi.org/project/optimum-intel/2.4.0/#files)

## 在项目里做一次回归测试

保留一条在 2.3.0 下通过的 `forward` 调用，原样放到 2.4.0 里跑一遍。再按新签名给 `block_tap_masks` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward` 在 2.4.0 新增了 `block_tap_masks`，并给它留了默认值。我的第一条测试会沿用 2.3.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.4.0 调用 `forward` 时，省略 `block_tap_masks` 会取什么值？你准备拿哪一项结果和 2.3.0 对照？
