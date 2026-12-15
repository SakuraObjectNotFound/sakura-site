---
title: "用 Java 查一笔订单，读懂 MCP 和 Skill"
description: "包裹寄出了，AI 怎么连周五送到都敢保证？跟着订单 A17 走进 Java 服务，看 MCP 查到了什么、Skill 又该教助手怎么说。"
pubDate: 2026-12-10
updatedDate: "2026-12-12"
ai: {"kind": "guide", "topic": "connections"}
tags: ["Java", "MCP", "Agent Skills", "Spring AI"]
featured: false
draft: false
---

“我的订单 A17 到哪儿了？”客服助手答：“已发货，预计周五送达。”把这句话拆开看，前半句需要发货记录，后半句还得有物流公司的预计时间。假如系统只查到了发货状态，那个“周五”是从哪里来的？

## 先约定 Java 服务能回答什么

先把模型放到一边。假设有一笔只属于当前顾客的演示订单，服务掌握它的状态，快递公司还没给送达日期。查单接口可以只返回下面两个字段。

```json
{
  "status": "SHIPPED",
  "estimatedDelivery": null
}
```

我会先拿这个响应写一个测试。客服可以说“包裹已经发出，快递公司还没给预计送达时间”。如果回答里多了一个日期，测试就该失败。这个用例把“查到了什么”和“允许说什么”连在了一起。

## 模型怎样请求工具调用

应用向模型介绍一个只读工具 `lookupOrder`，参数是订单号。收到顾客的问题后，模型可以给出这样的调用意图。这里省略了各家模型的消息外层。

```json
{"name":"lookupOrder","arguments":{"orderId":"A17"}}
```

应用拿到请求，从已经验证的会话中取出顾客身份，再调用 Java 服务。服务按顾客和订单号一起查询，只返回允许展示的字段。订单号由顾客提供，身份由应用确认。想看如何将 Java 方法暴露为工具，可以接着读[用 Spring AI 调用 Java 方法](/zh/blog/spring-ai-tool-calling-java/)。

## 多一个客户端时，MCP 放在哪儿

现在给售后同事再做一个桌面助手。网页和桌面端都要知道工具叫什么、接受什么参数、结果长什么样。可以把查单能力放在一个 MCP 服务端，由两个宿主各自的客户端发现并调用它。服务端仍然调用原来的订单服务，权限检查也留在那里。

MCP 还支持资源和提示模板。具体可用的能力取决于两端协商的结果。这个例子只需要工具。使用 Spring AI 1.0 时，可以先按客户端文档配置一个本地标准输入输出连接。[MCP 架构](https://modelcontextprotocol.io/docs/learn/architecture) · [Spring AI 1.0 客户端](https://docs.spring.io/spring-ai/reference/1.0/api/mcp/mcp-client-boot-starter-docs.html)

## 把客服的处理习惯写进 Skill

值班同事最清楚遇到缺失信息该怎么答。可以在 `order-status/SKILL.md` 里写一份简短的操作说明，交给支持 Agent Skills 的宿主加载。下面是示例文件。[Agent Skills 文件规范](https://agentskills.io/specification)

```markdown
---
name: order-status
description: Check a customer's shipment status and explain the delivery estimate.
---

1. Ask for the order ID if it is missing.
2. Call lookupOrder for that order.
3. Quote the delivery date only when the carrier supplies one.
4. If the lookup times out, offer to try again.
```

Skill 让同事能一起维护答复步骤。订单的访问权限由服务端执行。密钥留在服务配置中，工具返回的文字按业务数据处理。

## 拿三张工单验收

| 顾客发来的信息 | 应当看到的行为 |
|---|---|
| “订单发了吗？” | 先问订单号，等待补充 |
| “帮我查 A17” | 报告已发货，说明预计时间待定 |
| 另一个账号询问 A17 | 服务端拒绝披露订单内容 |

最后把查单服务切到模拟超时。读一遍助手的回答，看看顾客能否分清“这次没查到”和“包裹没发出”。这两个状态会让人做出完全不同的决定。

## 读后有感

我更愿意先写那条送达日期为空的用例。顺利送达的包裹很难暴露问题，恰好少一个字段时，工具、提示和客服口径之间的缝隙就看得见了。

## 思考

如果物流公司把预计时间从周五改到周一，下一次查单时，该怎样让顾客知道哪一条消息更新了？
