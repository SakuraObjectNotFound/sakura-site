---
title: "mlx-lm 0.31.1 · sample_utils.make_logits_processors 增加显式参数 presence_penalty"
description: "参数表有了新面孔，看看封装层能不能把它递进去。sample_utils.make_logits_processors 在 mlx-lm 0.31.1 明列了 presence_penalty，0.30.7 的签名没列这一项。"
pubDate: 2026-03-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-11", "source": "https://pypi.org/project/mlx-lm/0.31.1/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.30.7 到 0.31.1 的变化

从 0.30.7 升到 0.31.1 时，先看 `mlx_lm.sample_utils.make_logits_processors` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `presence_penalty`, `presence_context_size`, `frequency_penalty`, `frequency_context_size`

## 对照发行文件

对照对象是 `mlx_lm-0.30.7-py3-none-any.whl` 与 `mlx_lm-0.31.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlx_lm-0.30.7-py3-none-any.whl" "mlx_lm.sample_utils.make_logits_processors"
python inspect_ai_wheel.py "mlx_lm-0.31.1-py3-none-any.whl" "mlx_lm.sample_utils.make_logits_processors"
```

[PyPI · 0.30.7 · 2026-02-12](https://pypi.org/project/mlx-lm/0.30.7/#files) · [PyPI · 0.31.1 · 2026-03-11](https://pypi.org/project/mlx-lm/0.31.1/#files)

## 在项目里做一次回归测试

保留一条在 0.30.7 下通过的 `make_logits_processors` 调用，原样放到 0.31.1 里跑一遍。再按新签名给 `presence_penalty` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`mlx_lm.sample_utils.make_logits_processors` 在 0.31.1 新增了 `presence_penalty`，并给它留了默认值。我的第一条测试会沿用 0.30.7 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `mlx_lm.sample_utils.make_logits_processors` 的参数？从 0.30.7 升到 0.31.1 后，怎样用一次测试查明 `presence_penalty` 是否仍由这一层决定？
