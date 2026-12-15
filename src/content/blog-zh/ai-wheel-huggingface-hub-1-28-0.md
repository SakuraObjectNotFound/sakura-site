---
title: "huggingface-hub 1.28.0 · HfApi.update_inference_endpoint 增加显式参数 tensor_parallel_size"
description: "如果你手写过参数白名单，现在适合翻出来看看。HfApi.update_inference_endpoint 在 huggingface-hub 1.28.0 明列了 tensor_parallel_size，1.27.0 的签名没列这一项。"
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

```shell
python inspect_ai_wheel.py "huggingface_hub-1.27.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_inference_endpoint"
python inspect_ai_wheel.py "huggingface_hub-1.28.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_inference_endpoint"
```

[PyPI · 1.27.0 · 2026-08-07](https://pypi.org/project/huggingface-hub/1.27.0/#files) · [PyPI · 1.28.0 · 2026-08-18](https://pypi.org/project/huggingface-hub/1.28.0/#files)

## 在项目里做一次回归测试

保留一条在 1.27.0 下通过的 `update_inference_endpoint` 调用，原样放到 1.28.0 里跑一遍。再按新签名给 `tensor_parallel_size` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`huggingface_hub.hf_api.HfApi.update_inference_endpoint` 在 1.28.0 新增了 `tensor_parallel_size`，并给它留了默认值。我的第一条测试会沿用 1.27.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `huggingface_hub.hf_api.HfApi.update_inference_endpoint` 的参数？从 1.27.0 升到 1.28.0 后，怎样用一次测试查明 `tensor_parallel_size` 是否仍由这一层决定？
