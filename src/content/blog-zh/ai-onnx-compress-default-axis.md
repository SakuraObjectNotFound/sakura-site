---
title: "ONNX Compress：使用默认轴"
description: "改动有凭有据，输出却没露出超过容差的破绽。在 ONNX Compress 的 test_compress_default_axis 样例里，input 展平后下标 3 处的值从 4 改为 5，其余输入不动。"
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

条件向量决定哪些值留下，也决定后续位置是否前移。

把输入 `input` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `output` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[3, 2]` | `1, 2, 3, 4` |
| `condition` | `bool` | `[5]` | `False, True, False, False` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_compress_default_axis", 3)
```

## 输出结果

```text
input[flat 3]: 4 -> 5
output: [2] -> [2]
changed = 0
```

## 换一个输入位置

```python
probe("test_compress_default_axis", 0)
```

```text
input[flat 0]: 1 -> 2
output: [2] -> [2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_compress_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_compress_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Compress：1](/zh/blog/ai-onnx-compress-1/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Compress` 中，一次把 `4` 改成 `5`，另一次把 `1` 改成 `2`，`output` 都没有出现超出容差的差异。样本只覆盖了索引 3 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_compress_default_axis` 的输入表。想让 `output` 至少有一处可见变化，你会先改哪个值？为什么？
