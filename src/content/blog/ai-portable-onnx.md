---
title: "Checking an ONNX handoff from file to first prediction"
description: "Compare metadata, operator sets, integer arithmetic and cold starts across runtimes."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI News", "safetensors", "onnx", "onnxruntime"]
draft: false
summaryZh: "用元数据、算子集、整数运算和冷启动对齐两种运行环境。"
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://github.com/onnx/onnx/releases/tag/v1.23.0", "publisher": "onnx"}
---

An ONNX model file needs a program that can read it and carry out the operations inside. ONNX Runtime is one such program. Feeding it an input and calculating the result is called inference.

Prepare a small input with a checked answer. Load the model on the new device and run that input three times, timing loading, the first calculation and the next two separately. If positive inputs work but negative ones give an answer off by one, turn to the integer division example below.

The dates below identify the 2026 releases discussed at each stage of delivery. The files, inputs and timing exercises are examples devised for this article.

<span id="case-ai-release-safetensors-v0-8-0"></span>

## 06-09 · Checking tensor metadata after the Safetensors 0.8 upgrade

Safetensors 0.8.0 changed the inputs to the low-level serialize and serialize_file APIs on June 9. TensorSpec represents tensor metadata, and these writes now release the GIL.

### Identical tensors, distinct labels

Identify whether each call site uses a low-level function or a framework wrapper. Write a matrix and an empty tensor, reopen the file and compare keys, dtypes, shapes and values. Then test concurrent writes to distinct files.

Save identical tensors with experiment labels A and B. On readback assert equal tensor values and distinct experiment IDs.

<span id="case-ai-release-onnx-v1-23-0"></span>

## 09-18 · Checking ONNX IR and operator-set compatibility separately

ONNX 1.23.0 advanced the IR from 13 to 14 on September 18 and added SwiGLU. The model container and its operator semantics have separate version numbers.

### Change one version at a time

Read ir_version from the exported artifact, then list every domain and version in opset_import. Record parse, session creation and fixed-input execution as separate steps in a compatibility table. Preserve the first error.

Draw a two-by-two grid. Rows identify the model file format (IR) and columns identify a version of the rules for its operations (opset). Read down a column to see whether a change of format affects loading. Read across a row to check execution with a different opset. Use actual exports and record any combination you cannot produce. Editing version labels alone cannot establish compatibility.

<span id="case-ai-release-onnx-v1-21-0"></span>

## 03-27 · Checking integer division when reviewing ONNX opset 26

ONNX 1.21.0 raised the operator set to 26 on March 27. Its release records a correction to integer Div that uses truncation. Positive operands alone cannot distinguish truncation from flooring.

### Signed division

Use integer numerators [-7, 7, -7, 7] and denominators [3, -3, -3, 3]. Truncation towards zero gives [-2, -2, 2, 2]. Record the tensor type, declared opset and runtime version.

Divide −7 by 3. Truncation towards zero gives −2 and flooring gives −3. With positive 7 the two implementations agree on 2. For the original vector, flooring yields `[-3, -3, 2, 2]`. Only the first two positions distinguish the rules.

<span id="case-ai-release-onnxruntime-v1-26-0"></span>

## 05-08 · Measuring cold starts for ORT-format models

The May 8 ONNX Runtime 1.26.0 notes link an optional memory-mapped loading change for ORT-format models. File opening, session creation and first inference can easily collapse into one deployment metric.

### On first opening the file

Keep one .ort file and mark process start, session readiness and first output separately. Repeat with fresh processes, then record a warm-cache series. Include model size, execution provider and filesystem.

Restarting an app clears process state. If the file remains in the operating system cache, label the run “new process, warm file”.

<span id="case-ai-release-onnxruntime-v1-29-0"></span>

## 08-12 · Checking a browser inference migration from WebGL

ONNX Runtime 1.29.0 documented the deprecation direction for WebGL and JSEP on August 12 and recommended the native WebGPU execution provider. Browser capabilities and operator coverage depend on the deployment.

### Identify the execution backend

Pin one deployed model and a small input. Record the adapter, execution provider, session setup time and output differences in target browsers. Exercise the frontend fallback on a device without WebGPU and check that reading and tools still work.

Keep one run with acceleration disabled on the same machine. Check which backend actually ran inference even when both pages display answers.

## Sources

- [2026-06-09 · safetensors v0.8.0](https://github.com/safetensors/safetensors/releases/tag/v0.8.0)
- [2026-09-18 · onnx v1.23.0](https://github.com/onnx/onnx/releases/tag/v1.23.0)
- [2026-03-27 · onnx v1.21.0](https://github.com/onnx/onnx/releases/tag/v1.21.0)
- [2026-05-08 · onnxruntime v1.26.0](https://github.com/microsoft/onnxruntime/releases/tag/v1.26.0)
- [2026-08-12 · onnxruntime v1.29.0](https://github.com/microsoft/onnxruntime/releases/tag/v1.29.0)

## Reflection

I’d pack minus seven for the trip to a new device. Seven divided by three gives two under both rounding rules, however impressive the timing chart. With minus seven divided by three, truncation gives minus two and flooring gives minus three.

## A question to consider

Start both clocks at process launch. On A the session is ready at two seconds and the first result arrives at three. On B it’s ready at one second but the result takes four. A friend needs an answer fast. Which device do you lend them, and could session timing alone steer you wrong?
