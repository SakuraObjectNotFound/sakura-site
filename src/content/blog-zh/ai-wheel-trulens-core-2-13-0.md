---
title: "trulens-core 2.13.0 · DB.get_records_and_feedback 增加显式参数 matched_record_ids"
description: "签名多了位来客，先别急着给它填值。从 trulens-core 2.12.0 升到 2.13.0，matched_record_ids 出现在 DB.get_records_and_feedback 的显式形参里。"
pubDate: 2026-08-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-14", "source": "https://pypi.org/project/trulens-core/2.13.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.12.0 到 2.13.0 的变化

从 2.12.0 升到 2.13.0 时，先看 `trulens.core.database.base.DB.get_records_and_feedback` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `matched_record_ids`, `include_conversation_context`, `start_time`, `end_time`

## 对照发行文件

对照对象是 `trulens_core-2.12.0-py3-none-any.whl` 与 `trulens_core-2.13.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trulens_core-2.12.0-py3-none-any.whl" "trulens.core.database.base.DB.get_records_and_feedback"
python inspect_ai_wheel.py "trulens_core-2.13.0-py3-none-any.whl" "trulens.core.database.base.DB.get_records_and_feedback"
```

[PyPI · 2.12.0 · 2026-08-06](https://pypi.org/project/trulens-core/2.12.0/#files) · [PyPI · 2.13.0 · 2026-08-14](https://pypi.org/project/trulens-core/2.13.0/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`trulens.core.database.base.DB.get_records_and_feedback` 在 2.13.0 新增了 `matched_record_ids`，并给它留了默认值。我的第一条测试会沿用 2.12.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `trulens.core.database.base.DB.get_records_and_feedback` 的参数？从 2.12.0 升到 2.13.0 后，怎样用一次测试查明 `matched_record_ids` 是否仍由这一层决定？
