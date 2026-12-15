---
title: "comet-ml 3.58.6 · connection_upload.send_direct_s3_multipart_file adds the named parameter multipart_options"
description: "Wrote your own list of allowed arguments? Time to dust it off. connection_upload.send_direct_s3_multipart_file names multipart_options explicitly in comet-ml 3.58.6. The 3.58.5 signature leaves it off the list."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/comet-ml/3.58.6/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "如果你手写过参数白名单，现在适合翻出来看看。connection_upload.send_direct_s3_multipart_file 在 comet-ml 3.58.6 明列了 multipart_options，3.58.5 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 3.58.5 with 3.58.6

Compare the signature of `comet_ml.connection.connection_upload.send_direct_s3_multipart_file` in 3.58.5 and 3.58.6. Start with the arguments your application passes by name.

- New named parameters · `multipart_options`, `parts_pool`
- New names without a default · `multipart_options`

## Inspect both wheels

The comparison uses `comet_ml-3.58.5-py3-none-any.whl` and `comet_ml-3.58.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "comet_ml-3.58.5-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
python inspect_ai_wheel.py "comet_ml-3.58.6-py3-none-any.whl" "comet_ml.connection.connection_upload.send_direct_s3_multipart_file"
```

[PyPI · 3.58.5 · 2026-08-18](https://pypi.org/project/comet-ml/3.58.5/#files) · [PyPI · 3.58.6 · 2026-08-27](https://pypi.org/project/comet-ml/3.58.6/#files)

## A regression check for your project

Find a call to `send_direct_s3_multipart_file` in your tests that worked with 3.58.5. Bind its arguments against the 3.58.6 signature. Record where `multipart_options` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would keep one call to `comet_ml.connection.connection_upload.send_direct_s3_multipart_file` that omits `multipart_options`. The 3.58.5 signature did not require it, but 3.58.6 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Which layer builds the arguments for `comet_ml.connection.connection_upload.send_direct_s3_multipart_file`? What test would tell you whether it still controls `multipart_options` after the move from 3.58.5 to 3.58.6?
