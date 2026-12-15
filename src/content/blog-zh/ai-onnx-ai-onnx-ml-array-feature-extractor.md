---
title: "ONNX ArrayFeatureExtractor：按索引提取数组特征"
description: "给输入留个记号，输出端却找不到超出容差的痕迹。在 ONNX ArrayFeatureExtractor 的 test_ai_onnx_ml_array_feature_extractor 样例里，x 展平后下标 6 处的值从 6 改为 7，其余输入不动。"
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

## 换一个输入位置

```python
probe("test_ai_onnx_ml_array_feature_extractor", 0)
```

```text
x[flat 0]: 0 -> 1
z: [3, 2] -> [3, 2]
changed = 1
first [0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_ai_onnx_ml_array_feature_extractor](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_ai_onnx_ml_array_feature_extractor)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

每次都重新加载 `ArrayFeatureExtractor` 的原始输入。改 `x` 的展平索引 6（`6` 到 `7`），`z` 没有一项变化。改索引 0（`0` 到 `1`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_ai_onnx_ml_array_feature_extractor` 中，若把索引 6 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
