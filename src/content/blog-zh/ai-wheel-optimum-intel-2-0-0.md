---
title: "optimum-intel 2.0.0 · accelerator_utils.openvino_infer_framework_load_model 增加显式参数 model_classes"
description: "对照 optimum-intel 的 1.27.0 和 2.0.0 两份 Python 发行文件，accelerator_utils.openvino_infer_framework_load_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-10", "source": "https://pypi.org/project/optimum-intel/2.0.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model` 的定义位置，可以看到这些差异。

- 新增形参 · `model_classes`, `framework`

## 如何复核

对照对象是 `optimum_intel-1.27.0-py3-none-any.whl` 与 `optimum_intel-2.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "optimum_intel-1.27.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
python inspect_ai_wheel.py "optimum_intel-2.0.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
```

[PyPI · 1.27.0 · 2025-12-23](https://pypi.org/project/optimum-intel/1.27.0/#files) · [PyPI · 2.0.0 · 2026-06-10](https://pypi.org/project/optimum-intel/2.0.0/#files)

## 留给应用的一项回归练习

用两张尺寸不同、各有一个带颜色标记的图做对照，把尺寸、顺序与返回坐标连在同一条记录里。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `model_classes` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

若结果的行列顺序发生变化，哪个标记能最快暴露它？
