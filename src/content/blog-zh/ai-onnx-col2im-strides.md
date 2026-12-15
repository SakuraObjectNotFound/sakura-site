---
title: "ONNX Col2Im：步幅"
description: "满场输出，只有一处举手说数值变了。在 ONNX Col2Im 的 test_col2im_strides 样例里，input 展平后下标 18 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-10-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

相邻块重叠时，可以向同一个输出像素作贡献。

把输入 `input` 展平后，将索引 18 处的值从 `0` 改为 `1`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[1, 9, 4]` | `0, 0, 0, 0` |
| `image_shape` | `int64` | `[2]` | `5, 5` |
| `block_shape` | `int64` | `[2]` | `3, 3` |

模型显式指定的属性为 `{"strides": [2, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_strides", 18)
```

## 输出结果

```text
input[flat 18]: 0 -> 1
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 3, 1]: 0 -> 1
```

## 换一个输入位置

```python
probe("test_col2im_strides", 0)
```

```text
input[flat 0]: 0 -> 1
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_col2im_strides](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_strides)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Col2Im：填充](/zh/blog/ai-onnx-col2im-pads/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `Col2Im` 的两次实验里，`changed` 都是 1。改输入索引 18，输出 `[0, 0, 3, 1]` 从 `0` 变为 `1`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `0` 变为 `1`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_col2im_strides` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 0, 3, 1]` 和 `[0, 0, 0, 0]`？
