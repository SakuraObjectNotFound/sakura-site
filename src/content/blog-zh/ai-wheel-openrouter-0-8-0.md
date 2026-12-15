---
title: "openrouter 0.8.0 · Embeddings.list_models 增加显式参数 x_open_router_title"
description: "参数表有了新面孔，看看封装层能不能把它递进去。openrouter 0.7.11 → 0.8.0，Embeddings.list_models 新增显式参数 x_open_router_title。"
pubDate: 2026-03-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-27", "source": "https://pypi.org/project/openrouter/0.8.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.7.11 到 0.8.0 的变化

从 0.7.11 升到 0.8.0 时，先看 `openrouter.embeddings.Embeddings.list_models` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `x_open_router_title`, `x_open_router_categories`
- 旧版单有的形参 · `x_title`

## 对照发行文件

对照对象是 `openrouter-0.7.11-py3-none-any.whl` 与 `openrouter-0.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openrouter-0.7.11-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
python inspect_ai_wheel.py "openrouter-0.8.0-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
```

[PyPI · 0.7.11 · 2026-02-23](https://pypi.org/project/openrouter/0.7.11/#files) · [PyPI · 0.8.0 · 2026-03-27](https://pypi.org/project/openrouter/0.8.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `x_title`，挑一个具体的值，沿着封装层追到 `list_models`。在 0.7.11 和 0.8.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

升级到 `openrouter 0.8.0` 时，我会先在配置字典里找 `x_title`。`openrouter.embeddings.Embeddings.list_models` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `openrouter.embeddings.Embeddings.list_models` 的参数？从 0.7.11 升到 0.8.0 后，怎样用一次测试查明 `x_title` 是否仍由这一层决定？
