---
title: "speechbrain 1.1.0 · Pretrained.from_hparams 移除显式参数 pymodule_file"
description: "对照 speechbrain 的 1.0.3 和 1.1.0 两份 Python 发行文件，Pretrained.from_hparams 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/speechbrain/1.1.0/#files", "publisher": "speechbrain · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.3 到 1.1.0 的变化

从 1.0.3 升到 1.1.0 时，先看 `speechbrain.inference.interfaces.Pretrained.from_hparams` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `pymodule_file`, `overrides`, `savedir`, `use_auth_token`, `revision`, `download_only`, `huggingface_cache_dir`, `overrides_must_match`, `local_strategy`

## 对照发行文件

对照对象是 `speechbrain-1.0.3-py3-none-any.whl` 与 `speechbrain-1.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "speechbrain-1.0.3-py3-none-any.whl" "speechbrain.inference.interfaces.Pretrained.from_hparams"
python inspect_ai_wheel.py "speechbrain-1.1.0-py3-none-any.whl" "speechbrain.inference.interfaces.Pretrained.from_hparams"
```

[PyPI · 1.0.3 · 2025-04-07](https://pypi.org/project/speechbrain/1.0.3/#files) · [PyPI · 1.1.0 · 2026-03-31](https://pypi.org/project/speechbrain/1.1.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `pymodule_file`，挑一个具体的值，沿着封装层追到 `from_hparams`。在 1.0.3 和 1.1.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

升级到 `speechbrain 1.1.0` 时，我会先在配置字典里找 `pymodule_file`。`speechbrain.inference.interfaces.Pretrained.from_hparams` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `speechbrain.inference.interfaces.Pretrained.from_hparams` 的参数？从 1.0.3 升到 1.1.0 后，怎样用一次测试查明 `pymodule_file` 是否仍由这一层决定？
