---
title: "ONNX 模型交付前，怎样查清格式兼容与推理差异"
description: "用元数据、算子集、整数运算和冷启动对齐两种运行环境。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI News", "safetensors", "onnx", "onnxruntime"]
draft: false
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://github.com/onnx/onnx/releases/tag/v1.23.0", "publisher": "onnx"}
---

把同一份输入连跑三遍，分别记录首次装载、首次推理和后续推理。再换一个包含负数的输入，核对输出值和类型。若第二轮才出差异，先查两边实际调用的算子定义，保留运行时和模型版本。

各节月日对应 2026 年的公告或论文版本。以下练习由本站设计，用来复查这些技术在具体任务里的表现。

<span id="case-ai-release-safetensors-v0-8-0"></span>

## 06-09 · 升级 Safetensors 后先核对写入元数据

6 月 9 日的 Safetensors 0.8.0 改动了底层 serialize 和 serialize_file 的输入，张量说明改用 TensorSpec；发布说明还记录了写入期间释放 GIL。

### 相同张量，不同实验号

先区分调用点使用的是底层函数还是框架封装。用一个二维张量和一个零长度张量做写入、重开、逐项核对，记录键、dtype、形状和内容。通过后才给不同文件添加并行写入实验。

让两个文件包含相同张量，元数据分别记录实验 A 和 B。读取后分别断言张量相等、实验编号不同。

<span id="case-ai-release-onnx-v1-23-0"></span>

## 09-18 · 分开检查 ONNX 的 IR 版本与算子集

9 月 18 日的 ONNX 1.23.0 将 IR 从 13 提升到 14，并记录了 SwiGLU 算子。容器格式和算子语义各有版本，部署记录需要两项。

### 分开改变两个版本

用导出的模型读取 ir_version，再逐项列出 opset_import 里的域和版本。在一份兼容表里分别记录解析模型、创建会话、用固定输入运行的结果；保留首条失败消息。

画两行两列。行表示 IR 版本，列表示算子集。先锁定一列再换行，才能把容器读取失败和算子支持问题分开。

<span id="case-ai-release-onnx-v1-21-0"></span>

## 03-27 · ONNX Opset 26 中怎样检查整数除法

3 月 27 日的 ONNX 1.21.0 将算子集提到 26，发布记录还列出了整数 Div 的向零截断修订。只测正数的导出检查会看不出向下取整和向零截断的区别。

### 负数除法该怎样取整

设计一个整型向量，元素依次为 -7、7、-7、7，除数依次为 3、-3、-3、3。向零截断的目标向量是 [-2,-2,2,2]。记录张量类型、模型声明的 opset 和实际执行器版本。

用 -7 除以 3。向零截断得到 -2，向下取整得到 -3。若改成 7 除以 3，两种实现恰好都给出 2。按原来的顺序，向下取整会给出 `[-3, -3, 2, 2]`，所以能区分这两种规则的是前两个位置。

<span id="case-ai-release-onnxruntime-v1-26-0"></span>

## 05-08 · 为 ORT 格式模型设计一次冷启动测量

5 月 8 日的 ONNX Runtime 1.26.0 发布记录指向一个可选的 ORT 格式模型内存映射加载改动。部署上最容易混在一起的是文件打开、会话创建和首次推理。

### 第一次打开文件

保留同一份 .ort 文件，分开记录进程开始、会话就绪和首个结果三个时间点。先在新进程重复，再记录热缓存实验；把模型大小、执行提供方和文件系统也写在表里。

重启应用只清掉进程里的状态。若文件仍在操作系统缓存里，把这一轮记成“新进程、热文件”。

<span id="case-ai-release-onnxruntime-v1-29-0"></span>

## 08-12 · 浏览器推理从 WebGL 迁移时怎样验收

8 月 12 日的 ONNX Runtime 1.29.0 记录了 WebGL 和 JSEP 的弃用方向，推荐原生 WebGPU 执行提供方。浏览器支持与模型算子覆盖取决于实际部署环境。

### 确认实际执行后端

挑一个实际模型和固定小输入，在目标浏览器记录适配器、执行提供方、会话建立时间与输出差异。再在缺少 WebGPU 的环境走一遍前端降级，确认阅读和工具页面仍能使用。

同一台电脑上保留一次禁用加速的对照。界面能返回答案时，仍要核对实际执行推理的后端。

## 参考资料

- [2026-06-09 · safetensors v0.8.0](https://github.com/safetensors/safetensors/releases/tag/v0.8.0)
- [2026-09-18 · onnx v1.23.0](https://github.com/onnx/onnx/releases/tag/v1.23.0)
- [2026-03-27 · onnx v1.21.0](https://github.com/onnx/onnx/releases/tag/v1.21.0)
- [2026-05-08 · onnxruntime v1.26.0](https://github.com/microsoft/onnxruntime/releases/tag/v1.26.0)
- [2026-08-12 · onnxruntime v1.29.0](https://github.com/microsoft/onnxruntime/releases/tag/v1.29.0)

## 读后有感

换设备时我会把负七也打包带走。七除以三，两种取整方式都给二，速度再漂亮也看不出分歧。轮到负七除以三，一个给负二，一个给负三，这道小算术总算值回了行李费。

## 思考

同一个程序第一次打开很慢，第二次却很快。你会从哪一刻开始计时，才好告诉朋友第一次要等多久？
