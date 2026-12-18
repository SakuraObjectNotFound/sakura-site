---
title: "Java 后端工程师怎样验收一个只读工具"
description: "给只读库存工具准备一个已知数量的商品，核对工具返回、模型表述与异常处理。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "roles"}
tags: ["Role Skills", "AI"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

## 给 P-12 留一条可核对的库存记录

任务给定 SKU P-12，演示数据中它有 8 件库存。交付物包含工具声明、一次带请求编号的调用记录和三条测试。验收时检查成功响应里的 8，未知商品返回明确状态，超时保留请求编号并提示稍后再查。基础项是三条分支都能重放；进阶项是别人换一个 SKU 也能沿记录定位数据来源。

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

[岗位能力对标](/zh/ai/roles/)

## 读后有感

我会让验收人自己改一次 SKU。只点预先录好的成功路径，很难看到交接以后还剩多少能力。

## 思考

如果库存服务能返回上一小时的缓存值，超时时该如何表达数据时间？
