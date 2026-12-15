---
title: "ONNX Cast：FLOAT16 转 浮点"
description: "输入换了个数，输出也恰好只换了一个。巧合吗？在 ONNX Cast 的 test_cast_FLOAT16_to_FLOAT 样例里，input 展平后下标 6 处的值从 0.2646484 改为 1.264648，其余输入不动。"
pubDate: 2026-10-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

将目标类型与数值一起看，留意舍入和目标能表示的范围。

把输入 `input` 展平后，将索引 6 处的值从 `0.2646484` 改为 `1.264648`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float16` | `[3, 4]` | `0.1182861, 0.6401367, 0.1433105, 0.9448242` |

模型显式指定的属性为 `{"to": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cast_FLOAT16_to_FLOAT", 6)
```

## 输出结果

```text
input[flat 6]: 0.2646484 -> 1.264648
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.2646484 -> 1.264648
```

## 换一个输入位置

```python
probe("test_cast_FLOAT16_to_FLOAT", 0)
```

```text
input[flat 0]: 0.1182861 -> 1.118164
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.1182861 -> 1.118164
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_cast_FLOAT16_to_FLOAT](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cast_FLOAT16_to_FLOAT)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Cast：浮点 转 BFLOAT16](/zh/blog/ai-onnx-cast-float-to-bfloat16/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `Cast` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `0.2646484` 变为 `1.264648`。改索引 0，变化移到了 `[0, 0]`，从 `0.1182861` 变为 `1.118164`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_cast_FLOAT16_to_FLOAT` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
