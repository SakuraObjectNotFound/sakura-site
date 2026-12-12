---
title: "onnxscript 0.7.0 · vision.torchvision_roi_align 增加显式参数 rois"
description: "对照 onnxscript 的 0.6.2 和 0.7.0 两份 Python 发行文件，vision.torchvision_roi_align 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-20", "source": "https://pypi.org/project/onnxscript/0.7.0/#files", "publisher": "onnxscript · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.6.2 到 0.7.0 的变化

从 0.6.2 升到 0.7.0 时，先看 `onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `rois`, `pooled_height`, `pooled_width`
- 旧版单有的形参 · `boxes`, `output_size`
- 新增无默认值项 · `rois`, `spatial_scale`, `pooled_height`, `pooled_width`
- 旧版单有的无默认值项 · `boxes`, `output_size`

## 对照发行文件

对照对象是 `onnxscript-0.6.2-py3-none-any.whl` 与 `onnxscript-0.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "onnxscript-0.6.2-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align"
python inspect_ai_wheel.py "onnxscript-0.7.0-py3-none-any.whl" "onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align"
```

[PyPI · 0.6.2 · 2026-02-10](https://pypi.org/project/onnxscript/0.6.2/#files) · [PyPI · 0.7.0 · 2026-04-20](https://pypi.org/project/onnxscript/0.7.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.6.2 上跑通过的 `torchvision_roi_align` 调用。把原参数按 0.7.0 的签名绑定一次，查清 `rois` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align` 在 0.7.0 要求提供 `rois`，而 0.6.2 里的 `boxes` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `onnxscript.function_libs.torch_lib.ops.vision.torchvision_roi_align` 的参数？从 0.6.2 升到 0.7.0 后，怎样用一次测试查明 `rois` 是否仍由这一层决定？
