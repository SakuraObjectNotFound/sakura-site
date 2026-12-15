---
title: "ONNX MaxUnpool：导出 含 输出 形状"
description: "对照表上只需要一支笔、一个圈，输出就这一处变了。在 ONNX MaxUnpool 的 test_maxunpool_export_with_output_shape 样例里，xT 展平后下标 2 处的值从 7 改为 8，其余输入不动。"
pubDate: 2026-09-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

保存的池化索引决定值回到哪个位置。

把输入 `xT` 展平后，将索引 2 处的值从 `7` 改为 `8`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `xT` | `float32` | `[1, 1, 2, 2]` | `5, 6, 7, 8` |
| `xI` | `int64` | `[1, 1, 2, 2]` | `5, 7, 13, 15` |
| `output_shape` | `int64` | `[4]` | `1, 1, 5, 5` |

模型显式指定的属性为 `{"kernel_shape": [2, 2], "strides": [2, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxunpool_export_with_output_shape", 2)
```

## 输出结果

```text
xT[flat 2]: 7 -> 8
y: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 3, 1]: 7 -> 8
```

## 换一个输入位置

```python
probe("test_maxunpool_export_with_output_shape", 0)
```

```text
xT[flat 0]: 5 -> 6
y: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 1, 1]: 5 -> 6
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_maxunpool_export_with_output_shape](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxunpool_export_with_output_shape)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX MaxUnpool：导出 不含 输出 形状](/zh/blog/ai-onnx-maxunpool-export-without-output-shape/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `MaxUnpool` 的两次实验里，`changed` 都是 1。改输入索引 2，输出 `[0, 0, 3, 1]` 从 `7` 变为 `8`。改索引 0，变化移到了 `[0, 0, 1, 1]`，从 `5` 变为 `6`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_maxunpool_export_with_output_shape` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 0, 3, 1]` 和 `[0, 0, 1, 1]`？
