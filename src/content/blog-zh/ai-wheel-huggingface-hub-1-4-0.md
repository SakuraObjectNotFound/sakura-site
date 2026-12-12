---
title: "huggingface-hub 1.4.0 · HfApi.list_models 移除显式参数 language"
description: "对照 huggingface-hub 的 0.36.1 和 1.4.0 两份 Python 发行文件，HfApi.list_models 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-04", "source": "https://pypi.org/project/huggingface-hub/1.4.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.36.1 到 1.4.0 的变化

从 0.36.1 升到 1.4.0 时，先看 `huggingface_hub.hf_api.HfApi.list_models` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `language`, `library`, `tags`, `task`

## 对照发行文件

对照对象是 `huggingface_hub-0.36.1-py3-none-any.whl` 与 `huggingface_hub-1.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "huggingface_hub-0.36.1-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_models"
python inspect_ai_wheel.py "huggingface_hub-1.4.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_models"
```

[PyPI · 0.36.1 · 2026-02-02](https://pypi.org/project/huggingface-hub/0.36.1/#files) · [PyPI · 1.4.0 · 2026-02-04](https://pypi.org/project/huggingface-hub/1.4.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `language`，挑一个具体的值，沿着封装层追到 `list_models`。在 0.36.1 和 1.4.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

升级到 `huggingface-hub 1.4.0` 时，我会先在配置字典里找 `language`。`huggingface_hub.hf_api.HfApi.list_models` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `huggingface_hub.hf_api.HfApi.list_models` 的参数？从 0.36.1 升到 1.4.0 后，怎样用一次测试查明 `language` 是否仍由这一层决定？
