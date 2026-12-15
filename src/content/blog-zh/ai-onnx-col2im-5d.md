---
title: "ONNX Col2Im：5 维"
description: "在 ONNX Col2Im 的 test_col2im_5d 样例里，input 展平后下标 60 处的值从 61 改为 62，其余输入不动。谁跟着变了？逐项点名，输出里只有一个位置应声。"
pubDate: 2026-11-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

相邻块重叠时，可以向同一个输出像素作贡献。

把输入 `input` 展平后，将索引 60 处的值从 `61` 改为 `62`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[1, 10, 12]` | `1, 6, 11, 16` |
| `image_shape` | `int64` | `[3]` | `3, 4, 5` |
| `block_shape` | `int64` | `[3]` | `1, 1, 5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_5d", 60)
```

## 输出结果

```text
input[flat 60]: 61 -> 62
output: [1, 2, 3, 4, 5] -> [1, 2, 3, 4, 5]
changed = 1
first [0, 1, 0, 0, 0]: 61 -> 62
```

## 换一个输入位置

```python
probe("test_col2im_5d", 0)
```

```text
input[flat 0]: 1 -> 2
output: [1, 2, 3, 4, 5] -> [1, 2, 3, 4, 5]
changed = 1
first [0, 0, 0, 0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_col2im_5d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_5d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Col2Im：步幅](/zh/blog/ai-onnx-col2im-strides/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `Col2Im` 的两次实验里，`changed` 都是 1。改输入索引 60，输出 `[0, 1, 0, 0, 0]` 从 `61` 变为 `62`。改索引 0，变化移到了 `[0, 0, 0, 0, 0]`，从 `1` 变为 `2`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_col2im_5d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 1, 0, 0, 0]` 和 `[0, 0, 0, 0, 0]`？
