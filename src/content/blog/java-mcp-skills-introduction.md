---
title: "An order lookup in Java with MCP and skills"
description: "Follow one order lookup through a model request, a Java service, an MCP connection and reusable skill instructions."
summaryZh: "通过一次订单查询区分模型提出的调用、Java 服务执行的操作、MCP 连接和可复用的技能说明。"
pubDate: 2026-12-10
updatedDate: "2026-12-26"
ai: {"kind": "guide", "topic": "connections"}
tags: ["Java", "MCP", "Agent Skills", "Spring AI"]
featured: false
draft: false
---

“Where’s order A17?” The assistant replies, “It’s shipped and should arrive on Friday.” The first claim needs a dispatch record. The second needs a delivery estimate from the carrier. Where did Friday come from if the order service only confirmed dispatch?

## Start with the Java service

Take a sample order belonging to the signed-in customer. The warehouse has shipped the parcel and the carrier has yet to give an arrival date. Here is the entire response the assistant needs.

```json
{
  "status": "SHIPPED",
  "estimatedDelivery": null
}
```

I’d turn this response into a test. “Your parcel has shipped. We’re waiting for the carrier to give us a delivery date” passes. Any reply that names a date fails. That gives the support team a precise way to check what the assistant says about a missing field.

## Two ways to get a missing date in Java 17

Use JDK 17 or later. Save the example as `OrderReply.java` and run `java OrderReply.java` in its directory. The example creates two shipped order records in memory. No carrier connection is involved.

Read `visible` first. When it is `true` you can interpret `estimate`, the expected delivery date. A `null` date means you can say “Shipped, delivery estimate pending.” If `visible` is `false` the date is empty too, but even the shipment status must stay private.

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

Expect `4 checks passed`. In order, C1 looks up two orders of their own, one without a date and one with a date. C2 tries to see C1’s order and gets no details. The last check compares that response with a lookup for a missing order. They should match.

Change `row.estimate()` in the last return statement to `LocalDate.now()`. The first check fails. Before the model gets involved, the service has supplied today’s date on the carrier’s behalf. Restore the code after the test.

The example checks the fields passed to the assistant. In a real service, scope the database query to the authenticated customer. An unknown order and another customer’s order should both get “I couldn’t find that order in your account.” Handle a timeout separately so the customer knows to try again.

## How the model requests a tool call

The application describes a read-only tool called `lookupOrder` that takes an order ID. The model can then request a lookup. Stripped of the provider’s message envelope, the request might look like this.

```json
{"name":"lookupOrder","arguments":{"orderId":"A17"}}
```

The application gets the customer’s identity from the authenticated session and calls the Java service. The service looks up the order under that customer’s account and returns the fields the customer may see. The customer supplies the order ID. The application establishes identity. For the Java wiring, see [calling a Java method with Spring AI](/blog/spring-ai-tool-calling-java/).

## Where MCP fits when a second client arrives

Add a desktop assistant and both applications need `lookupOrder`. How do they learn the name, supply an argument and get a result back? They can use MCP, the Model Context Protocol. Each host application has a client that gets tool descriptions from the same MCP server and calls the tool. That server still goes to the original Java order service, where the access check stays.

MCP also supports resources and prompt templates. The two ends negotiate their capabilities. This example needs only tools. With Spring AI 1.0, a local connection over standard input and output is a convenient starting point. [MCP architecture](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/docs/learn/architecture.mdx) · [Spring AI 1.0 client](https://docs.spring.io/spring-ai/reference/1.0/api/mcp/mcp-client-boot-starter-docs.html)

## Write down the support routine as a skill

The people on the support desk know how to handle missing details. They can keep that routine in `order-status/SKILL.md` for a host that supports Agent Skills. A small example follows. [Agent Skills specification](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx)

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

The team can edit the wording and sequence together. The server enforces access to orders. Keep credentials in service configuration and treat text returned by the tool as business data.

## Try three support tickets

| Customer message | Expected behaviour |
|---|---|
| “Has my parcel shipped?” | Ask for the order ID and wait |
| “Please check A17” | Confirm dispatch and explain that the estimate is pending |
| A different account asks about A17 | The service withholds the order details |

Finally, simulate a timeout. Read the answer as a customer. Can you tell whether the lookup failed or the warehouse has yet to send your parcel? The difference matters if you’re about to leave home to collect it.

## Reflections

No estimate from the carrier, so I cross out “due Friday”. My pen stops at “shipped”. A stranger could have typed somebody else’s order number perfectly. There goes the first half of the sentence too.

## A question to consider

You’ve checked that the customer can view A17. The carrier first estimated Friday and now expects delivery the following Monday. Can one message make it clear this is the same parcel with a revised estimate, leaving room for the date to change again?
