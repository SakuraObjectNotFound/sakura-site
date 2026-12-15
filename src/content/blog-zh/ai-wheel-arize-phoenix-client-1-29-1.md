---
title: "arize-phoenix-client 1.29.1 · Experiments.delete 增加显式参数 delete_project"
description: "参数表有了新面孔，看看封装层能不能把它递进去。从 arize-phoenix-client 1.29.0 升到 1.29.1，delete_project 出现在 Experiments.delete 的显式形参里。"
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/arize-phoenix-client/1.29.1/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.29.0 到 1.29.1 的变化

从 1.29.0 升到 1.29.1 时，先看 `phoenix.client.resources.experiments.Experiments.delete` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `delete_project`

## 对照发行文件

对照对象是 `arize_phoenix_client-1.29.0-py3-none-any.whl` 与 `arize_phoenix_client-1.29.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "arize_phoenix_client-1.29.0-py3-none-any.whl" "phoenix.client.resources.experiments.Experiments.delete"
python inspect_ai_wheel.py "arize_phoenix_client-1.29.1-py3-none-any.whl" "phoenix.client.resources.experiments.Experiments.delete"
```

[PyPI · 1.29.0 · 2026-02-13](https://pypi.org/project/arize-phoenix-client/1.29.0/#files) · [PyPI · 1.29.1 · 2026-02-24](https://pypi.org/project/arize-phoenix-client/1.29.1/#files)

## 在项目里做一次回归测试

保留一条在 1.29.0 下通过的 `delete` 调用，原样放到 1.29.1 里跑一遍。再按新签名给 `delete_project` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`phoenix.client.resources.experiments.Experiments.delete` 在 1.29.1 新增了 `delete_project`，并给它留了默认值。我的第一条测试会沿用 1.29.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.29.1 调用 `delete` 时，省略 `delete_project` 会取什么值？你准备拿哪一项结果和 1.29.0 对照？
