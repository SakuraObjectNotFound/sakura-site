---
title: "openrouter 0.6.0 · Embeddings.list_models 增加显式参数 http_referer"
description: "只看包名看不出这点变化，放大到函数签名试试。从 openrouter 0.1.3 升到 0.6.0，http_referer 出现在 Embeddings.list_models 的显式形参里。"
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/openrouter/0.6.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.3 到 0.6.0 的变化

从 0.1.3 升到 0.6.0 时，先看 `openrouter.embeddings.Embeddings.list_models` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `http_referer`, `x_title`

## 对照发行文件

对照对象是 `openrouter-0.1.3-py3-none-any.whl` 与 `openrouter-0.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openrouter-0.1.3-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
python inspect_ai_wheel.py "openrouter-0.6.0-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
```

[PyPI · 0.1.3 · 2026-01-22](https://pypi.org/project/openrouter/0.1.3/#files) · [PyPI · 0.6.0 · 2026-02-06](https://pypi.org/project/openrouter/0.6.0/#files)

## 在项目里做一次回归测试

保留一条在 0.1.3 下通过的 `list_models` 调用，原样放到 0.6.0 里跑一遍。再按新签名给 `http_referer` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`openrouter.embeddings.Embeddings.list_models` 在 0.6.0 新增了 `http_referer`，并给它留了默认值。我的第一条测试会沿用 0.1.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `openrouter.embeddings.Embeddings.list_models` 的参数？从 0.1.3 升到 0.6.0 后，怎样用一次测试查明 `http_referer` 是否仍由这一层决定？
