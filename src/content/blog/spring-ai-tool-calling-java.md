---
title: "Tool Calling in Java: Let the LLM Call Your Spring Services"
description: "Trace a Spring AI tool request through model arguments, Java validation and the result returned to the model."
summaryZh: "沿一次 Spring AI 工具调用，检查模型提出的参数、Java 端的验证和交给模型的返回值。"
pubDate: 2026-11-18
updatedDate: "2026-12-26"
tags: ["Spring AI", "Tool Calling", "Spring Boot", "Java"]
featured: false
draft: false
---

A customer asks where today’s order has got to. The order service holds the current status. Expose the lookup as a Java method, let the model request a call, and keep authorisation, execution and the choice of returned fields in the application.

Alice can look up A-1001. Change one digit to A-1002 and the order belongs to Bob in the same tenant. Both IDs pass the format check. The server needs the signed-in user’s identity to decide who can see each order.

[Download the local exercises](/downloads/spring-labs-35d625af.zip). Unzip them and run `mvn "-Dtest=ToolsTest" test` in the directory containing `pom.xml` with JDK 17 and Maven 3.9. The first run downloads dependencies. None of the five tests needs an API key. One uses a model stub to call the registered tool. Look for three failed lookups in `ToolsTest`. Bob’s A-1002, B-1001 in another tenant and the missing A-9999 all yield `Order unavailable`. The wording gives no clue which orders exist.

## The flow

1. Alice asks “Where is order A-1001?”
2. The model requests `getOrder({ "orderId": "A-1001" })`.
3. Spring AI invokes the registered Java method. It queries with the signed-in identity and order number. The test data gives this order the status `packed`.
4. The tool result goes back to the model. The answer can say “packed”. It has no evidence for “delivered”.

Step two supplies only an order number. Step three needs to know that Alice signed in. Where does that identity come from?

## A read-only example

Put the two public types in `Order.java` and `ScopedOrderTools.java`. The exercise enables `-parameters` and checks that the tool exposes `orderId` while keeping tenant and user IDs private. The later validation snippet and shorter `answer` method illustrate individual checks. Keep only one version of `answer` in the service.

Build `UserContext` from the authenticated server-side identity. It supplies the tenant and user IDs. This example assumes an application `OrderRepository` that queries by tenant, owner and order ID together and returns `Optional<Order>`. Create a tool instance per request so a shared bean never retains the current user.

```java
public record Order(String id, String status, LocalDate estimatedDelivery) {}

public class ScopedOrderTools {

  private final OrderRepository orders;

  private final UserContext user;

  public ScopedOrderTools(OrderRepository orders, UserContext user) {
    this.orders = orders;
    this.user = java.util.Objects.requireNonNull(user);
  }

  @Tool(description = "Look up an order by its ID. Returns the status and estimated delivery date.")
  public Order getOrder(
      @ToolParam(description = "Order ID, for example A-1001") String orderId) {
    if (orderId == null || !orderId.matches("[A-Z]-[0-9]{4}")) {
      throw new IllegalArgumentException("Invalid order ID");
    }
    return orders.findByTenantIdAndOwnerIdAndId(user.tenantId(), user.userId(), orderId)
        .orElseThrow(() -> new IllegalArgumentException("Order unavailable"));
  }
}
```

The tool description is part of the prompt. Say what the tool does, what it returns and when to use it. “Handle the address” leaves open whether the call changes the order. “Look up the delivery address” makes the scope clearer.

## Wiring it into the chat client

```java
@Service
public class SupportService {

  private final ChatClient chatClient;
  private final OrderRepository orders;

  public SupportService(ChatClient.Builder builder, OrderRepository orders) {
    this.chatClient = builder.build();
    this.orders = orders;
  }

  public String answer(String question, UserContext user) {
    return chatClient.prompt()
        .system("""
            You are a support assistant. Use the provided tools for order facts.
            Never invent an order status. If a tool fails, say so and ask for the order ID.
            """)
        .tools(new ScopedOrderTools(orders, user))
        .user(question)
        .call()
        .content();
  }
}
```

When the tool is registered, Spring AI provides its name, purpose and input format (schema) to the model. If the model selects `getOrder`, Spring AI runs the method in the application and passes its result to the next turn. The exercise uses a stub to check that path. Test a real model’s tool choice separately.

## Guardrails that matter

### Read-only first

Start with tools that cannot change state. `getOrder`, `getShipmentEta`, `searchKnowledgeBase`. Write operations need a different design: explicit user confirmation, idempotency keys, audit logs, and a human-approved path for destructive actions.

### Validate arguments

The model can send `null`, an empty string, or an order ID from another tenant. Validate before touching the database:

```java
if (orderId == null || !orderId.matches("[A-Z]-[0-9]{4}")) {
  throw new IllegalArgumentException("Invalid order ID");
}
```

Try `a-1001` from the exercise. The lowercase letter fails validation and the lookup count should stay at zero. Switch to `A-1002`. It passes this check, but Alice still cannot see Bob’s order.

### Authorize in the tool, not in the prompt

Open `ToolsTest` and look at the parameter names it checks. The model can supply `orderId`. The application takes both `tenantId` and `userId` from the verified login.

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

The repository must enforce all three predicates. Test one caller against their own order, another owner’s order in the same tenant, an order in a different tenant and a missing ID. Only the first should return an order. The other three should give the same unavailable response to avoid disclosing whether an order exists.

### Keep results small

Here `Order` contains just the order ID, status and estimated delivery date. A progress check needs neither the recipient’s phone number nor other orders on the account. Fewer fields also mean less text to send back to the model.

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

Rename `orderId` to `id` and give the model a second tool that searches by customer ID. Ask it to “look up A-1001” again. Check which method receives the number. As the tool list grows, use actual selection mistakes to decide which names to clarify and which tools to group by task.

A tool call adds a model round trip. If a page already has the order number and needs only a status, it can call the order service directly. A write raises a further problem. The tool can commit a change and the next model request can still fail. The two share no transaction. A retry needs a way to recognise completed operations, with a compensating action where appropriate.

## The rule I use

If a tool can change money, access, or irreversible state, it does not go into the model's tool list without a confirmation step. Read-only calls can still expose private data. Verify the caller’s scope and limit returned fields and call counts.

RAG and tool calling are complementary: retrieve the policy document, call the order service for the facts, then let the model explain the result. The next article compares Spring AI and LangChain4j for teams choosing a Java stack.

## Related

- [Add RAG to an existing Spring Boot app](/blog/spring-ai-rag-existing-spring-boot/)
- [Streaming LLM responses with SSE](/blog/streaming-llm-responses-spring-boot-sse/)
- [Spring AI vs LangChain4j](/blog/spring-ai-vs-langchain4j/)

## Reflections

“Can I still change the address?” That little “can” is doing a lot of work. Letting the lookup method change the address too might save me a method in the demo. It might also cost me a trip across town to collect my parcel.

## A question to consider

“Could I get this delivered to work?” The office address is on file and the order is theirs. The tools can check delivery coverage and change the address. Which calls are appropriate now? Write one sentence telling the customer what confirming would do.
