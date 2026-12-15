---
title: "openai-agents 0.16.0 · tar_utils.validate_tarfile 增加显式参数 allow_external_symlink_targets"
description: "按名字传参的朋友，请核对一下通讯录。从 openai-agents 0.15.3 升到 0.16.0，allow_external_symlink_targets 出现在 tar_utils.validate_tarfile 的显式形参里。"
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-07", "source": "https://pypi.org/project/openai-agents/0.16.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.15.3 到 0.16.0 的变化

从 0.15.3 升到 0.16.0 时，先看 `agents.sandbox.util.tar_utils.validate_tarfile` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `allow_external_symlink_targets`

## 对照发行文件

对照对象是 `openai_agents-0.15.3-py3-none-any.whl` 与 `openai_agents-0.16.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai_agents-0.15.3-py3-none-any.whl" "agents.sandbox.util.tar_utils.validate_tarfile"
python inspect_ai_wheel.py "openai_agents-0.16.0-py3-none-any.whl" "agents.sandbox.util.tar_utils.validate_tarfile"
```

[PyPI · 0.15.3 · 2026-05-06](https://pypi.org/project/openai-agents/0.15.3/#files) · [PyPI · 0.16.0 · 2026-05-07](https://pypi.org/project/openai-agents/0.16.0/#files)

## 在项目里做一次回归测试

保留一条在 0.15.3 下通过的 `validate_tarfile` 调用，原样放到 0.16.0 里跑一遍。再按新签名给 `allow_external_symlink_targets` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`agents.sandbox.util.tar_utils.validate_tarfile` 在 0.16.0 新增了 `allow_external_symlink_targets`，并给它留了默认值。我的第一条测试会沿用 0.15.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.16.0 调用 `validate_tarfile` 时，省略 `allow_external_symlink_targets` 会取什么值？你准备拿哪一项结果和 0.15.3 对照？
