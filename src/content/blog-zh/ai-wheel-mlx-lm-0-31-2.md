---
title: "mlx-lm 0.31.2 · BatchGenerator.insert 增加显式参数 all_tokens"
description: "对照 mlx-lm 的 0.31.1 和 0.31.2 两份 Python 发行文件，BatchGenerator.insert 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/mlx-lm/0.31.2/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.31.1 到 0.31.2 的变化

从 0.31.1 升到 0.31.2 时，先看 `mlx_lm.generate.BatchGenerator.insert` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `all_tokens`, `state_machines`
- 旧版单有的形参 · `prompt_checkpoints`

## 对照发行文件

对照对象是 `mlx_lm-0.31.1-py3-none-any.whl` 与 `mlx_lm-0.31.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlx_lm-0.31.1-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.insert"
python inspect_ai_wheel.py "mlx_lm-0.31.2-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.insert"
```

[PyPI · 0.31.1 · 2026-03-11](https://pypi.org/project/mlx-lm/0.31.1/#files) · [PyPI · 0.31.2 · 2026-04-07](https://pypi.org/project/mlx-lm/0.31.2/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `prompt_checkpoints`，挑一个具体的值，沿着封装层追到 `insert`。在 0.31.1 和 0.31.2 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

升级到 `mlx-lm 0.31.2` 时，我会先在配置字典里找 `prompt_checkpoints`。`mlx_lm.generate.BatchGenerator.insert` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `mlx_lm.generate.BatchGenerator.insert` 的参数？从 0.31.1 升到 0.31.2 后，怎样用一次测试查明 `prompt_checkpoints` 是否仍由这一层决定？
