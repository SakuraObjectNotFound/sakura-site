---
title: "optimum-intel 2.0.0 · accelerator_utils.openvino_infer_framework_load_model 增加显式参数 model_classes"
description: "对照 optimum-intel 的 1.27.0 和 2.0.0 两份 Python 发行文件，accelerator_utils.openvino_infer_framework_load_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-10", "source": "https://pypi.org/project/optimum-intel/2.0.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.27.0 到 2.0.0 的变化

从 1.27.0 升到 2.0.0 时，先看 `optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `model_classes`, `framework`

## 对照发行文件

对照对象是 `optimum_intel-1.27.0-py3-none-any.whl` 与 `optimum_intel-2.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "optimum_intel-1.27.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
python inspect_ai_wheel.py "optimum_intel-2.0.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
```

[PyPI · 1.27.0 · 2025-12-23](https://pypi.org/project/optimum-intel/1.27.0/#files) · [PyPI · 2.0.0 · 2026-06-10](https://pypi.org/project/optimum-intel/2.0.0/#files)

## 在项目里做一次回归测试

保留一条在 1.27.0 下通过的 `openvino_infer_framework_load_model` 调用，原样放到 2.0.0 里跑一遍。再按新签名给 `model_classes` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `model_classes` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.0.0 调用 `openvino_infer_framework_load_model` 时，省略 `model_classes` 会取什么值？你准备拿哪一项结果和 1.27.0 对照？
