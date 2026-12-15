---
title: "ONNX Concat：沿轴 0 处理 1 维张量"
description: "谁跟着变了？逐项点名，输出里只有一个位置应声。ONNX Concat（opset 13，test_concat_1d_axis_0）中，value0 展平后下标 1 处的值从 2 改为 3。"
pubDate: 2026-02-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

拼接轴决定每个来源在输出中的起点。

把输入 `value0` 展平后，将索引 1 处的值从 `2` 改为 `3`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `value0` | `float32` | `[2]` | `1, 2` |
| `value1` | `float32` | `[2]` | `3, 4` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_concat_1d_axis_0", 1)
```

## 输出结果

```text
value0[flat 1]: 2 -> 3
output: [4] -> [4]
changed = 1
first [1]: 2 -> 3
```

## 换一个输入位置

```python
probe("test_concat_1d_axis_0", 0)
```

```text
value0[flat 0]: 1 -> 2
output: [4] -> [4]
changed = 1
first [0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_concat_1d_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_concat_1d_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Concat：3 维 轴 2](/zh/blog/ai-onnx-concat-3d-axis-2/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `Concat` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `2` 变为 `3`。改索引 0，变化移到了 `[0]`，从 `1` 变为 `2`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_concat_1d_axis_0` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
