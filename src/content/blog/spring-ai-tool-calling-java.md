---
title: "Tool Calling in Java: Let the LLM Call Your Spring Services"
description: "A small, safe pattern for exposing Spring beans as LLM tools with Spring AI, including validation, authorization, and the guardrails demos skip."
summaryZh: "用 Spring AI 把 Spring Bean 暴露成 LLM 工具：参数校验、授权、审计，以及哪些写操作不该开放。"
pubDate: 2026-11-18
updatedDate: "2026-12-12"
tags: ["Spring AI", "Tool Calling", "Spring Boot", "Java"]
featured: false
draft: false
---

A customer asks where today’s order has got to. The order service holds the current status. Expose the lookup as a Java method, let the model request a call, and keep authorisation, execution and the choice of returned fields in the application.

The demo is easy: annotate a method, pass the bean to `ChatClient`, and the model can call it. The production version is mostly about what you **do not** expose, and how you validate what comes back.

## The flow

1. The user asks: "Where is order A-1001?"
2. The model returns a tool call: `getOrder({ "orderId": "A-1001" })`.
3. Spring AI invokes your Java method and sends the result back to the model.
4. The model turns the result into a natural-language answer.

The model never runs your code directly. It requests a tool by name; your application executes it. That distinction is where the security boundary lives.

## A read-only example

```java
public record Order(String id, String status, LocalDate estimatedDelivery) {}

@Service
public class OrderTools {

  private final OrderRepository orders;

  public OrderTools(OrderRepository orders) {
    this.orders = orders;
  }

  @Tool(description = "Look up an order by its ID. Returns the status and estimated delivery date.")
  public Order getOrder(
      @ToolParam(description = "Order ID, for example A-1001") String orderId) {
    return orders.findById(orderId)
        .orElseThrow(() -> new IllegalArgumentException("Unknown order: " + orderId));
  }
}
```

The description is part of the prompt. Write it for a model, not for a human: say what the tool does, what it returns, and when to use it. Vague descriptions produce wrong tool calls.

## Wiring it into the chat client

```java
@Service
public class SupportService {

  private final ChatClient chatClient;
  private final OrderTools orderTools;

  public SupportService(ChatClient.Builder builder, OrderTools orderTools) {
    this.chatClient = builder.build();
    this.orderTools = orderTools;
  }

  public String answer(String question) {
    return chatClient.prompt()
        .system("""
            You are a support assistant. Use the provided tools for order facts.
            Never invent an order status. If a tool fails, say so and ask for the order ID.
            """)
        .tools(orderTools)
        .user(question)
        .call()
        .content();
  }
}
```

Spring AI handles the tool-call loop: it sends the tool schema to the model, executes the requested method, returns the result, and asks the model for the final answer.

## Guardrails that matter

### Read-only first

Start with tools that cannot change state. `getOrder`, `getShipmentEta`, `searchKnowledgeBase`. Write operations need a different design: explicit user confirmation, idempotency keys, audit logs, and a human-approved path for destructive actions.

### Validate arguments

The model can send `null`, an empty string, or an order ID from another tenant. Validate before touching the database:

```java
if (orderId == null || !orderId.matches("[A-Z]-\\d{4}")) {
  throw new IllegalArgumentException("Invalid order ID");
}
```

Do not rely on the model to validate. It is not a security control.

### Authorize in the tool, not in the prompt

The tool runs with your application's permissions. If the caller can only see their own orders, the tool must check the caller's identity and tenant. Passing a `tenantId` from the model is not authorization; it is a suggestion.

A practical pattern is to bind the caller context outside the model:

```java
public String answer(String question, UserContext user) {
  return chatClient.prompt()
      .tools(new ScopedOrderTools(orders, user))
      .user(question)
      .call()
      .content();
}
```

`ScopedOrderTools` only exposes the current user's data, regardless of what the model asks for.

### Keep results small

Tool results consume tokens. Return a small DTO, not an entire entity graph. If the tool returns 10 KB of JSON, the model pays for it and the answer gets worse.

### Log the calls

Log tool name, sanitized arguments, latency, and outcome. Do not log secrets or full prompts by default. Tool calls are the audit trail for "why did the model do that?"

## Testing tool calling

Test the tool directly first. It is ordinary Java:

```java
@Test
void rejectsUnknownOrder() {
  assertThrows(IllegalArgumentException.class, () -> tools.getOrder("A-9999"));
}
```

Then test the model integration with a small set of prompts and expected tool calls. Do not assert on the exact wording of the final answer; assert that the correct tool was called with the correct arguments, and that forbidden tools were not called.

## Limits

- **Too many tools confuse the model.** Keep the set small and namespaced. If you need twenty tools, split them into separate assistants or use a router.
- **Tool calling adds latency.** Each round trip costs time and tokens. For simple facts, a direct database query is faster and cheaper.
- **Schemas are prompts.** Rename a parameter badly and the model will pass the wrong value.
- **No transaction across the model and the database.** If a tool writes data and the model then fails, you need compensation or idempotency.

## The rule I use

If a tool can change money, access, or irreversible state, it does not go into the model's tool list without a confirmation step. Everything else is fair game for read-only automation.

RAG and tool calling are complementary: retrieve the policy document, call the order service for the facts, then let the model explain the result. The next article compares Spring AI and LangChain4j for teams choosing a Java stack.

## Related

- [Add RAG to an existing Spring Boot app](/blog/spring-ai-rag-existing-spring-boot/)
- [Streaming LLM responses with SSE](/blog/streaming-llm-responses-spring-boot-sse/)
- [Spring AI vs LangChain4j](/blog/spring-ai-vs-langchain4j/)

## Reflections

I would send a booking request twice. On the first attempt, the service commits the booking and the reply gets lost. One click can produce two calls. Recording the booking reference alongside the request ID lets me trace what the second call did.

## A question to consider

A guest really does want two identical rooms. How would your service distinguish a second booking from a retry of the first?
