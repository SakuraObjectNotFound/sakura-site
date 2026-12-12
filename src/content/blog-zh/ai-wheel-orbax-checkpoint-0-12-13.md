---
title: "orbax-checkpoint 0.12.13 · test_utils.is_compression_used 增加显式参数 expected_codec"
description: "对照 orbax-checkpoint 的 0.12.12 和 0.12.13 两份 Python 发行文件，test_utils.is_compression_used 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.12.12-py3-none-any.whl" "orbax.checkpoint.test_utils.is_compression_used"
python inspect_ai_wheel.py "orbax_checkpoint-0.12.13-py3-none-any.whl" "orbax.checkpoint.test_utils.is_compression_used"
```

[PyPI · 0.12.12 · 2026-11-19](https://pypi.org/project/orbax-checkpoint/0.12.12/#files) · [PyPI · 0.12.13 · 2026-11-30](https://pypi.org/project/orbax-checkpoint/0.12.13/#files)

## 在项目里做一次回归测试

保留一条在 0.12.12 下通过的 `is_compression_used` 调用，原样放到 0.12.13 里跑一遍。再按新签名给 `expected_codec` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `expected_codec` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.12.13 调用 `is_compression_used` 时，省略 `expected_codec` 会取什么值？你准备拿哪一项结果和 0.12.12 对照？
