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

使用 JDK 17 或更新版本。把下面的例子存为 `OrderReply.java`，在文件所在目录运行 `java OrderReply.java`。代码里现造了两份已发货的订单记录，在内存里查，不连接物流系统。

看返回值时先读 `visible`。它为 `true`，才轮到解释 `estimate`，也就是预计送达日期。日期为 `null`，顾客可以听到“已发货，时间待定”。若 `visible` 为 `false`，日期栏同样空着，这回连“已发货”都不能透露。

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

运行时应看到 `4 checks passed`。按代码顺序，C1 查自己的两笔订单，一笔没有日期，一笔有。C2 查 C1 的订单，看不到内容。最后一项把 C2 的结果和查询不存在的订单作比较，两份答复应该一样。

把最后一个返回值中的 `row.estimate()` 改成 `LocalDate.now()`，第一条检查就会失败。还没问模型，服务层已经替物流公司填上了今天。试完记得还原。

这个例子只检查返回给助手的字段。真实服务还需要用经过验证的身份限定查询范围。对查不到的订单和别人的订单，助手都只说“当前账号下找不到这笔订单”。查询超时要单独处理，让顾客知道可以稍后重试。

## 模型怎样请求工具调用

应用向模型介绍一个只读工具 `lookupOrder`，参数是订单号。收到顾客的问题后，模型可以给出这样的调用意图。这里省略了各家模型的消息外层。

```json
{"name":"lookupOrder","arguments":{"orderId":"A17"}}
```

应用拿到请求，从已经验证的会话中取出顾客身份，再调用 Java 服务。服务按顾客和订单号一起查询，只返回允许展示的字段。订单号由顾客提供，身份由应用确认。想看如何将 Java 方法暴露为工具，可以接着读[用 Spring AI 调用 Java 方法](/zh/blog/spring-ai-tool-calling-java/)。

## 多一个客户端时，MCP 放在哪儿

再做一个桌面助手，网页和桌面都要用到 `lookupOrder`。工具叫什么，收哪个参数，结果怎样交回来？可以约好按 MCP（模型上下文协议）来传。网页应用和桌面应用各带一个客户端，从同一个 MCP 服务端取得工具说明，再发出调用。服务端仍去找原来的 Java 订单服务，权限也仍由订单服务核对。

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

“预计周五送达”这半句，没查到日期，我知道得删。删到“已发货”，手倒停了一下。万一眼前这位只是把别人的订单号报得一字不差呢？这下连前半句都留不得。

## 思考

现在已核实顾客有权查看 A17。承运商先给了预计日期周五，后来改到下周一。只发一条提醒，怎么说清是同一个包裹改了预计日期，又不把下周一说成保证？
