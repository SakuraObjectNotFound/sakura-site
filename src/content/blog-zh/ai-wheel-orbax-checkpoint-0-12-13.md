---
title: "orbax-checkpoint 0.12.13 · test_utils.is_compression_used 增加显式参数 expected_codec"
description: "代码评审里的一道眼力题，哪一项刚有了名牌？从 orbax-checkpoint 0.12.12 升到 0.12.13，expected_codec 出现在 test_utils.is_compression_used 的显式形参里。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/orbax-checkpoint/0.12.13/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.12.12 到 0.12.13 的变化

从 0.12.12 升到 0.12.13 时，先看 `orbax.checkpoint.test_utils.is_compression_used` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `expected_codec`

## 对照发行文件

对照对象是 `orbax_checkpoint-0.12.12-py3-none-any.whl` 与 `orbax_checkpoint-0.12.13-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.12.12-py3-none-any.whl" "orbax.checkpoint.test_utils.is_compression_used"
python inspect_ai_wheel.py "orbax_checkpoint-0.12.13-py3-none-any.whl" "orbax.checkpoint.test_utils.is_compression_used"
```

[PyPI · 0.12.12 · 2026-11-19](https://pypi.org/project/orbax-checkpoint/0.12.12/#files) · [PyPI · 0.12.13 · 2026-11-30](https://pypi.org/project/orbax-checkpoint/0.12.13/#files)

## 在项目里做一次回归测试

保留一条在 0.12.12 下通过的 `is_compression_used` 调用，原样放到 0.12.13 里跑一遍。再按新签名给 `expected_codec` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`orbax.checkpoint.test_utils.is_compression_used` 在 0.12.13 新增了 `expected_codec`，并给它留了默认值。我的第一条测试会沿用 0.12.12 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.12.13 调用 `is_compression_used` 时，省略 `expected_codec` 会取什么值？你准备拿哪一项结果和 0.12.12 对照？
