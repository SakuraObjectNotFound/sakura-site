---
title: "ONNX NonZero：非零坐标的单点扰动"
description: "先别急着逐项找不同，连形状都变了。ONNX NonZero 的 test_nonzero_example 里，condition 展平后下标 2 处的值从 True 改为 False，输出 result 的形状从 [2, 3] 变成 [2, 2]。"
pubDate: 2026-05-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

跨过零可以改变输出坐标的数量。

把输入 `condition` 展平后，将索引 2 处的值从 `True` 改为 `False`。输出 `result` 的形状从 `[2, 3]` 变成 `[2, 2]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `condition` | `bool` | `[2, 2]` | `True, False, True, True` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonzero_example", 2)
```

## 输出结果

```text
condition[flat 2]: True -> False
result: [2, 3] -> [2, 2]
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nonzero_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonzero_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
输出 `result` 从 `[2, 3]` 变成 `[2, 2]`。调用方需要先重新核对形状，再决定怎样比较对应元素。

## 思考
保留其他输入，在 `condition` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
