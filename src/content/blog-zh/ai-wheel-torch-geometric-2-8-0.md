---
title: "torch-geometric 2.8.0 · PyGModelHubMixin.from_pretrained 移除显式参数 resume_download"
description: "对照 torch-geometric 的 2.7.0 和 2.8.0 两份 Python 发行文件，PyGModelHubMixin.from_pretrained 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-05", "source": "https://pypi.org/project/torch-geometric/2.8.0/#files", "publisher": "torch-geometric · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.7.0 到 2.8.0 的变化

从 2.7.0 升到 2.8.0 时，先看 `torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `resume_download`, `proxies`

## 对照发行文件

对照对象是 `torch_geometric-2.7.0-py3-none-any.whl` 与 `torch_geometric-2.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "torch_geometric-2.7.0-py3-none-any.whl" "torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained"
python inspect_ai_wheel.py "torch_geometric-2.8.0-py3-none-any.whl" "torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained"
```

[PyPI · 2.7.0 · 2025-10-15](https://pypi.org/project/torch-geometric/2.7.0/#files) · [PyPI · 2.8.0 · 2026-06-05](https://pypi.org/project/torch-geometric/2.8.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `resume_download`，挑一个具体的值，沿着封装层追到 `from_pretrained`。在 2.7.0 和 2.8.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

升级到 `torch-geometric 2.8.0` 时，我会先在配置字典里找 `resume_download`。`torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained` 的参数？从 2.7.0 升到 2.8.0 后，怎样用一次测试查明 `resume_download` 是否仍由这一层决定？
