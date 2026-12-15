---
title: "ONNX HannWindow：对称"
description: "先别急着逐项找不同，连形状都变了。ONNX HannWindow 的 test_hannwindow_symmetric 里，x 展平后下标 0 处的值从 10 改为 11，输出 y 的形状从 [10] 变成 [11]。"
pubDate: 2026-05-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

窗长决定变换前如何对一帧信号加权。

把输入 `x` 展平后，将索引 0 处的值从 `10` 改为 `11`。输出 `y` 的形状从 `[10]` 变成 `[11]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int32` | `[]` | `10` |

模型显式指定的属性为 `{"periodic": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hannwindow_symmetric", 0)
```

## 输出结果

```text
x[flat 0]: 10 -> 11
y: [10] -> [11]
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_hannwindow_symmetric](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hannwindow_symmetric)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX HannWindow：Hann 窗的单点扰动](/zh/blog/ai-onnx-hannwindow/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

输出 `y` 从 `[10]` 变成 `[11]`。调用方需要先重新核对形状，再决定怎样比较对应元素。

对照 [`test_hannwindow`](/zh/blog/ai-onnx-hannwindow/) 时，我会先核对 `periodic`。本例中这一项为 `0`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_hannwindow_symmetric` 中，若只替换这个标量或单元素输入的值，保留类型和形状，你会先核对哪一项输出？
