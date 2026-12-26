---
title: "用 Java 查一笔订单，读懂 MCP 和 Skill"
description: "通过一次订单查询区分模型提出的调用、Java 服务执行的操作、MCP 连接和可复用的技能说明。"
pubDate: 2026-12-10
updatedDate: "2026-12-26"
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

## 用 Java 17 区分两种空值

使用 JDK 17 或更新版本。把下面的例子保存为 `OrderReply.java`，运行 `java OrderReply.java`。这里把样本限定为已发货的订单。`visible` 表示当前顾客能否查看订单，`estimate` 表示承运商有没有给出日期。两种情况都可能得到空日期，客服的回答却完全不同。

```java
import java.time.LocalDate;

class OrderReply {
    record Shipment(String customerId, LocalDate estimate) {}
    record Reply(boolean visible, LocalDate estimate) {}

    static Reply lookup(String signedInId, Shipment row) {
        if (signedInId == null || row == null || !signedInId.equals(row.customerId())) {
            return new Reply(false, null);
        }
        return new Reply(true, row.estimate());
    }

    public static void main(String[] args) {
        var date = LocalDate.of(2026, 12, 18);
        var known = new Shipment("C1", date);
        var missing = lookup("C1", new Shipment("C1", null));
        var hidden = lookup("C2", known);
        if (!missing.equals(new Reply(true, null))
                || !lookup("C1", known).equals(new Reply(true, date))
                || !hidden.equals(new Reply(false, null))
                || !hidden.equals(lookup("C2", null))) {
            throw new AssertionError();
        }
        System.out.println("4 checks passed");
    }
}
```

运行时应看到 `4 checks passed`。试着把最后一个返回值中的 `row.estimate()` 改成 `LocalDate.now()`，第一条检查就会失败。这样可以在调用模型之前定位一个常见错误，服务层已经替物流公司编了一个日期。

这个例子只检查返回给助手的字段。真实服务还需要用经过验证的身份限定查询范围。对查不到的订单和别人的订单，助手都只说“当前账号下找不到这笔订单”。查询超时要单独处理，让顾客知道可以稍后重试。

## 模型怎样请求工具调用

应用向模型介绍一个只读工具 `lookupOrder`，参数是订单号。收到顾客的问题后，模型可以给出这样的调用意图。这里省略了各家模型的消息外层。

```json
{"name":"lookupOrder","arguments":{"orderId":"A17"}}
```

应用拿到请求，从已经验证的会话中取出顾客身份，再调用 Java 服务。服务按顾客和订单号一起查询，只返回允许展示的字段。订单号由顾客提供，身份由应用确认。想看如何将 Java 方法暴露为工具，可以接着读[用 Spring AI 调用 Java 方法](/zh/blog/spring-ai-tool-calling-java/)。

## 多一个客户端时，MCP 放在哪儿

现在给售后同事再做一个桌面助手。网页和桌面端都要知道工具叫什么、接受什么参数、结果长什么样。可以把查单能力放在一个 MCP 服务端，由两个宿主各自的客户端发现并调用它。服务端仍然调用原来的订单服务，权限检查也留在那里。

MCP 还支持资源和提示模板。具体可用的能力取决于两端协商的结果。这个例子只需要工具。使用 Spring AI 1.0 时，可以先按客户端文档配置一个本地标准输入输出连接。[MCP 架构](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/docs/learn/architecture.mdx) · [Spring AI 1.0 客户端](https://docs.spring.io/spring-ai/reference/1.0/api/mcp/mcp-client-boot-starter-docs.html)

## 把客服的处理习惯写进 Skill

值班同事最清楚遇到缺失信息该怎么答。可以在 `order-status/SKILL.md` 里写一份简短的操作说明，交给支持 Agent Skills 的宿主加载。下面是示例文件。[Agent Skills 文件规范](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx)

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

预计送达那格空着，我还得看一眼顾客能不能查这笔订单。能查 A17，承运商还没给日期，就说已经发货，预计时间待更新。换成无权查看的账号，连“已经发货”这句也得收回来。

## 思考

物流公司把 A17 的预计送达时间从周五改成了下周一。发给这笔订单的顾客时，你会怎样写一句提醒，让人看得出这是同一个包裹改了日期？
