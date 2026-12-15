---
title: "ONNX Col2Im：将列块还原到图像的单点扰动"
description: "输出端只留下一枚超过容差的脚印。在 ONNX Col2Im 的 test_col2im 样例里，input 展平后下标 12 处的值从 13 改为 14，其余输入不动。"
pubDate: 2026-04-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

相邻块重叠时，可以向同一个输出像素作贡献。

把输入 `input` 展平后，将索引 12 处的值从 `13` 改为 `14`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[1, 5, 5]` | `1, 6, 11, 16` |
| `image_shape` | `int64` | `[2]` | `5, 5` |
| `block_shape` | `int64` | `[2]` | `1, 5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im", 12)
```

## 输出结果

```text
input[flat 12]: 13 -> 14
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 2, 2]: 13 -> 14
```

## 换一个输入位置

```python
probe("test_col2im", 0)
```

```text
input[flat 0]: 1 -> 2
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_col2im](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `Col2Im` 的两次实验里，`changed` 都是 1。改输入索引 12，输出 `[0, 0, 2, 2]` 从 `13` 变为 `14`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `1` 变为 `2`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_col2im` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 0, 2, 2]` 和 `[0, 0, 0, 0]`？
