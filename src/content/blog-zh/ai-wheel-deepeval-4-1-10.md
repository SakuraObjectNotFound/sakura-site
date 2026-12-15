---
title: "deepeval 4.1.10 · EvaluationDataset.add_goldens_from_json_file 增加显式参数 persona_key_name"
description: "EvaluationDataset.add_goldens_from_json_file 在 deepeval 4.1.10 明列了 persona_key_name，4.1.9 的签名没列这一项。新版把名字写在明处了，旧代码传过它吗？"
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://pypi.org/project/deepeval/4.1.10/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.1.9 到 4.1.10 的变化

从 4.1.9 升到 4.1.10 时，先看 `deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `persona_key_name`

## 对照发行文件

对照对象是 `deepeval-4.1.9-py3-none-any.whl` 与 `deepeval-4.1.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "deepeval-4.1.9-py3-none-any.whl" "deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file"
python inspect_ai_wheel.py "deepeval-4.1.10-py3-none-any.whl" "deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file"
```

[PyPI · 4.1.9 · 2026-08-20](https://pypi.org/project/deepeval/4.1.9/#files) · [PyPI · 4.1.10 · 2026-08-21](https://pypi.org/project/deepeval/4.1.10/#files)

## 在项目里做一次回归测试

保留一条在 4.1.9 下通过的 `add_goldens_from_json_file` 调用，原样放到 4.1.10 里跑一遍。再按新签名给 `persona_key_name` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`deepeval.dataset.dataset.EvaluationDataset.add_goldens_from_json_file` 在 4.1.10 新增了 `persona_key_name`，并给它留了默认值。我的第一条测试会沿用 4.1.9 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 4.1.10 调用 `add_goldens_from_json_file` 时，省略 `persona_key_name` 会取什么值？你准备拿哪一项结果和 4.1.9 对照？
