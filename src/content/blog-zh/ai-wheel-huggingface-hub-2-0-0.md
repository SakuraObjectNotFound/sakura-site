---
title: "huggingface-hub 2.0.0 · HfApi.list_models 移除显式参数 model_name"
description: "对照 huggingface-hub 的 1.33.0 和 2.0.0 两份 Python 发行文件，HfApi.list_models 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/huggingface-hub/2.0.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.33.0 到 2.0.0 的变化

从 1.33.0 升到 2.0.0 时，先看 `huggingface_hub.hf_api.HfApi.list_models` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `model_name`

## 对照发行文件

对照对象是 `huggingface_hub-1.33.0-py3-none-any.whl` 与 `huggingface_hub-2.0.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "huggingface_hub-1.33.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_models"
python inspect_ai_wheel.py "huggingface_hub-2.0.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_models"
```

[PyPI · 1.33.0 · 2026-09-24](https://pypi.org/project/huggingface-hub/1.33.0/#files) · [PyPI · 2.0.0 · 2026-09-24](https://pypi.org/project/huggingface-hub/2.0.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `model_name`，挑一个具体的值，沿着封装层追到 `list_models`。在 1.33.0 和 2.0.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `model_name` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 2.0.0 里重放一次 `list_models` 调用，参数 `model_name` 最终去了哪里？把外层封装也一起查一遍。
