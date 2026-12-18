---
title: "Four inputs for a WebGPU NaN mask"
description: "Compare IsNaN and IsInf masks for a finite number, both infinities and NaN."
pubDate: 2026-11-17
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["AI News", "onnxruntime"]
featured: false
draft: false
summaryZh: "用有限数、正负无穷和 NaN 对照 IsNaN 与 IsInf 两个内核，逐项检查输出掩码。"
---

Version 0.6.0 of ONNX Runtime’s WebGPU plugin added kernels including IsNaN and IsInf. Both return booleans. Positive infinity and NaN should light up different positions. [microsoft/onnxruntime plugin-ep-webgpu/v0.6.0 · 2026-11-16](https://github.com/microsoft/onnxruntime/releases/tag/plugin-ep-webgpu/v0.6.0)

## Expected masks for finite values, infinities and NaN

In an environment with the plugin installed, give a one-node IsNaN graph four floating-point inputs in order: zero, NaN, positive infinity and negative infinity. The expected mask is false, true, false, false. Compare it with a CPU run on exactly the same array. Then inspect provider assignment or profiling to establish which provider ran the node. Matching values alone cannot distinguish a CPU fallback.

## Reflections

The infinity entries catch an implementation that marks every non-finite value. A sample containing only ordinary numbers and a NaN could miss it.

## A question to consider

Which positions should change when the graph uses IsInf instead?
