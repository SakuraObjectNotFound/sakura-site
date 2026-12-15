---
title: "ONNX DynamicQuantizeLinear：最小值 调整后"
description: "在输出里玩找不同，这局只需圈一处。在 ONNX DynamicQuantizeLinear 的 test_dynamicquantizelinear_min_adjusted 样例里，x 展平后下标 6 处的值从 1.5 改为 2.5，其余输入不动。"
pubDate: 2026-01-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动取值范围的端点还可能改变输出的尺度和零点。

把输入 `x` 展平后，将索引 6 处的值从 `1.5` 改为 `2.5`。输出 `y` 有 1 个位置的数值发生变化。输出 `y_scale` 的数值都在允许的误差范围内。输出 `y_zero_point` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `1, 2.1, 1.3, 2.5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dynamicquantizelinear_min_adjusted", 6)
```

## 输出结果

```text
x[flat 6]: 1.5 -> 2.5
y: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 96 -> 159
y_scale: [] -> []
changed = 0
y_zero_point: [] -> []
changed = 0
```

## 换一个输入位置

```python
probe("test_dynamicquantizelinear_min_adjusted", 0)
```

```text
x[flat 0]: 1 -> 2
y: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 64 -> 127
y_scale: [] -> []
changed = 0
y_zero_point: [] -> []
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_dynamicquantizelinear_min_adjusted](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dynamicquantizelinear_min_adjusted)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `DynamicQuantizeLinear` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `96` 变为 `159`。改索引 0，变化移到了 `[0, 0]`，从 `64` 变为 `127`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_dynamicquantizelinear_min_adjusted` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
