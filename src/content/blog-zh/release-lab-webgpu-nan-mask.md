---
title: "用四个输入检查 WebGPU 的 NaN 掩码"
description: "ONNX Runtime 的 WebGPU 插件 0.6.0 增加了 IsNaN 和 IsInf 等内核。两者都返回布尔值，但正无穷和 NaN 应落在不同的位置。"
pubDate: 2026-11-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI News", "onnxruntime"]
featured: false
draft: false
---

资料归档于 2026-11-17，本站首次发布于 2026-12-12。

ONNX Runtime 的 WebGPU 插件 0.6.0 增加了 IsNaN 和 IsInf 等内核。两者都返回布尔值，但正无穷和 NaN 应落在不同的位置。 [microsoft/onnxruntime plugin-ep-webgpu/v0.6.0 · 2026-11-16](https://github.com/microsoft/onnxruntime/releases/tag/plugin-ep-webgpu/v0.6.0)

## 在项目里验证

在已安装该插件的运行环境中，给只含 IsNaN 的小图输入一行浮点数：0、NaN、正无穷、负无穷。预期掩码按顺序为假、真、假、假。用同一份输入对照 CPU 的结果；再查运行配置或算子分配记录，确认该算子落在哪个执行提供程序上。只比输出，无法识别回退到 CPU 的情况。

## 读后有感

把无穷大放进样本，是为了挑出“把所有非有限值一概标记”的实现。普通数字加一个 NaN，反而可能放过这个错误。

## 思考

如果要单独测 IsInf，哪些位置的预期值会变？
