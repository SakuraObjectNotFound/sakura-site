---
title: "Four inputs for a WebGPU NaN mask"
description: "Slip NaN and infinity into four inputs and see which ones light up. Version 0.6.0 of ONNX Runtime’s WebGPU plugin added kernels including IsNaN and IsInf. Both return booleans. Positive infinity and NaN should light up different positions."
pubDate: 2026-11-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI News", "onnxruntime"]
featured: false
draft: false
summaryZh: "让 NaN 和无穷大混进四个输入里，看看谁会被圈出来。ONNX Runtime 的 WebGPU 插件 0.6.0 增加了 IsNaN 和 IsInf 等内核。两者都返回布尔值，但正无穷和 NaN 应落在不同的位置。"
---

Version 0.6.0 of ONNX Runtime’s WebGPU plugin added kernels including IsNaN and IsInf. Both return booleans. Positive infinity and NaN should light up different positions. [microsoft/onnxruntime plugin-ep-webgpu/v0.6.0 · 2026-11-16](https://github.com/microsoft/onnxruntime/releases/tag/plugin-ep-webgpu/v0.6.0)

## Try it in your project

In an environment with the plugin installed, give a one-node IsNaN graph four floating-point inputs in order: zero, NaN, positive infinity and negative infinity. The expected mask is false, true, false, false. Compare it with a CPU run on exactly the same array. Then inspect provider assignment or profiling to establish which provider ran the node. Matching values alone cannot distinguish a CPU fallback.

## Reflections

The infinity entries catch an implementation that marks every non-finite value. A sample containing only ordinary numbers and a NaN could miss it.

## A question to consider

Which positions should change when the graph uses IsInf instead?
