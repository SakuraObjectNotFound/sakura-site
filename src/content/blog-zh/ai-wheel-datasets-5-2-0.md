---
title: "datasets 5.2.0 · json.get_json_field_path_from_pyarrow_json_error 增加显式参数 examples"
description: "对照 datasets 的 5.1.0 和 5.2.0 两份 Python 发行文件，json.get_json_field_path_from_pyarrow_json_error 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-09", "source": "https://pypi.org/project/datasets/5.2.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.1.0 到 5.2.0 的变化

从 5.1.0 升到 5.2.0 时，先看 `datasets.utils.json.get_json_field_path_from_pyarrow_json_error` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `examples`

## 对照发行文件

对照对象是 `datasets-5.1.0-py3-none-any.whl` 与 `datasets-5.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "datasets-5.1.0-py3-none-any.whl" "datasets.utils.json.get_json_field_path_from_pyarrow_json_error"
python inspect_ai_wheel.py "datasets-5.2.0-py3-none-any.whl" "datasets.utils.json.get_json_field_path_from_pyarrow_json_error"
```

[PyPI · 5.1.0 · 2026-10-05](https://pypi.org/project/datasets/5.1.0/#files) · [PyPI · 5.2.0 · 2026-11-09](https://pypi.org/project/datasets/5.2.0/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`datasets.utils.json.get_json_field_path_from_pyarrow_json_error` 在 5.2.0 新增了 `examples`，并给它留了默认值。我的第一条测试会沿用 5.1.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 5.2.0 调用 `get_json_field_path_from_pyarrow_json_error` 时，省略 `examples` 会取什么值？你准备拿哪一项结果和 5.1.0 对照？
