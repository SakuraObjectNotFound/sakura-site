---
title: "trl 1.7.0 · utils.patch_chunked_lm_head 增加显式参数 output_router_logits"
description: "从 trl 1.6.0 升到 1.7.0，output_router_logits 出现在 utils.patch_chunked_lm_head 的显式形参里。把两版签名叠在一起，这个名字就冒出来了。"
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/trl/1.7.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.6.0 到 1.7.0 的变化

从 1.6.0 升到 1.7.0 时，先看 `trl.trainer.utils.patch_chunked_lm_head` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `output_router_logits`

## 对照发行文件

对照对象是 `trl-1.6.0-py3-none-any.whl` 与 `trl-1.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trl-1.6.0-py3-none-any.whl" "trl.trainer.utils.patch_chunked_lm_head"
python inspect_ai_wheel.py "trl-1.7.0-py3-none-any.whl" "trl.trainer.utils.patch_chunked_lm_head"
```

[PyPI · 1.6.0 · 2026-06-11](https://pypi.org/project/trl/1.6.0/#files) · [PyPI · 1.7.0 · 2026-06-25](https://pypi.org/project/trl/1.7.0/#files)

## 在项目里做一次回归测试

保留一条在 1.6.0 下通过的 `patch_chunked_lm_head` 调用，原样放到 1.7.0 里跑一遍。再按新签名给 `output_router_logits` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`trl.trainer.utils.patch_chunked_lm_head` 在 1.7.0 新增了 `output_router_logits`，并给它留了默认值。我的第一条测试会沿用 1.6.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.7.0 调用 `patch_chunked_lm_head` 时，省略 `output_router_logits` 会取什么值？你准备拿哪一项结果和 1.6.0 对照？
