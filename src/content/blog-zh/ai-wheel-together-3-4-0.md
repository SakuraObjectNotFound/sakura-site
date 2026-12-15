---
title: "together 3.4.0 · JigResource.deploy 增加显式参数 model_name"
description: "两份 wheel 摊在桌上，多出来的座位留给了谁？从 together 3.3.0 升到 3.4.0，model_name 出现在 JigResource.deploy 的显式形参里。"
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://pypi.org/project/together/3.4.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.3.0 到 3.4.0 的变化

从 3.3.0 升到 3.4.0 时，先看 `together.resources.beta.jig.jig.JigResource.deploy` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `model_name`, `traffic_weight`

## 对照发行文件

对照对象是 `together-3.3.0-py3-none-any.whl` 与 `together-3.4.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "together-3.3.0-py3-none-any.whl" "together.resources.beta.jig.jig.JigResource.deploy"
python inspect_ai_wheel.py "together-3.4.0-py3-none-any.whl" "together.resources.beta.jig.jig.JigResource.deploy"
```

[PyPI · 3.3.0 · 2026-11-19](https://pypi.org/project/together/3.3.0/#files) · [PyPI · 3.4.0 · 2026-11-24](https://pypi.org/project/together/3.4.0/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`together.resources.beta.jig.jig.JigResource.deploy` 在 3.4.0 新增了 `model_name`，并给它留了默认值。我的第一条测试会沿用 3.3.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `together.resources.beta.jig.jig.JigResource.deploy` 的参数？从 3.3.0 升到 3.4.0 后，怎样用一次测试查明 `model_name` 是否仍由这一层决定？
