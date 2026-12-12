---
title: "huggingface-hub 1.28.0 · HfApi.update_inference_endpoint 增加显式参数 tensor_parallel_size"
description: "对照 huggingface-hub 的 1.27.0 和 1.28.0 两份 Python 发行文件，HfApi.update_inference_endpoint 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-18", "source": "https://pypi.org/project/huggingface-hub/1.28.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.27.0 到 1.28.0 的变化

从 1.27.0 升到 1.28.0 时，先看 `huggingface_hub.hf_api.HfApi.update_inference_endpoint` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `tensor_parallel_size`, `data_parallel_size`

## 对照发行文件

对照对象是 `huggingface_hub-1.27.0-py3-none-any.whl` 与 `huggingface_hub-1.28.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "huggingface_hub-1.27.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_inference_endpoint"
python inspect_ai_wheel.py "huggingface_hub-1.28.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_inference_endpoint"
```

[PyPI · 1.27.0 · 2026-08-07](https://pypi.org/project/huggingface-hub/1.27.0/#files) · [PyPI · 1.28.0 · 2026-08-18](https://pypi.org/project/huggingface-hub/1.28.0/#files)

## 在项目里做一次回归测试

保留一条在 1.27.0 下通过的 `update_inference_endpoint` 调用，原样放到 1.28.0 里跑一遍。再按新签名给 `tensor_parallel_size` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `tensor_parallel_size` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.28.0 调用 `update_inference_endpoint` 时，省略 `tensor_parallel_size` 会取什么值？你准备拿哪一项结果和 1.27.0 对照？
