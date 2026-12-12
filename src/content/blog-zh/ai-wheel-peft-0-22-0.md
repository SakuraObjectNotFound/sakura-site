---
title: "peft 0.22.0 · lorafa.create_lorafa_optimizer 移除显式参数 r"
description: "对照 peft 的 0.21.3 和 0.22.0 两份 Python 发行文件，lorafa.create_lorafa_optimizer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://pypi.org/project/peft/0.22.0/#files", "publisher": "peft · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.21.3 到 0.22.0 的变化

从 0.21.3 升到 0.22.0 时，先看 `peft.optimizers.lorafa.create_lorafa_optimizer` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `r`, `lora_alpha`, `lr`, `weight_decay`, `use_rslora`
- 旧版单有的无默认值项 · `r`, `lora_alpha`, `lr`

## 对照发行文件

对照对象是 `peft-0.21.3-py3-none-any.whl` 与 `peft-0.22.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "peft-0.21.3-py3-none-any.whl" "peft.optimizers.lorafa.create_lorafa_optimizer"
python inspect_ai_wheel.py "peft-0.22.0-py3-none-any.whl" "peft.optimizers.lorafa.create_lorafa_optimizer"
```

[PyPI · 0.21.3 · 2026-11-13](https://pypi.org/project/peft/0.21.3/#files) · [PyPI · 0.22.0 · 2026-11-19](https://pypi.org/project/peft/0.22.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `r`，挑一个具体的值，沿着封装层追到 `create_lorafa_optimizer`。在 0.21.3 和 0.22.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

升级到 `peft 0.22.0` 时，我会先在配置字典里找 `r`。`peft.optimizers.lorafa.create_lorafa_optimizer` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `peft.optimizers.lorafa.create_lorafa_optimizer` 的参数？从 0.21.3 升到 0.22.0 后，怎样用一次测试查明 `r` 是否仍由这一层决定？
