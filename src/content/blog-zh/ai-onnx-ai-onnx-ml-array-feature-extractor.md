---
title: "ONNX ArrayFeatureExtractor：ai onnx ml 数组 特征 提取"
description: "在 ONNX 1 号算子集中观察提取特征列。固定 test_ai_onnx_ml_array_feature_extractor 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-08-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

索引决定了下一阶段收到的特征次序。

把输入 `x` 展平后，将索引 6 处的值从 `6` 改为 `7`。输出 `z` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `0, 1, 2, 3` |
| `y` | `int64` | `[2]` | `0, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_ai_onnx_ml_array_feature_extractor", 6)
```

## 输出结果

```text
x[flat 6]: 6 -> 7
z: [3, 2] -> [3, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_ai_onnx_ml_array_feature_extractor](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_ai_onnx_ml_array_feature_extractor)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
输入 `x` 的改动在输出 `z` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `z` 的 6 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
