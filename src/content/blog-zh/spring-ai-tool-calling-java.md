---
title: "Java 里的 Tool Calling：让 LLM 调用你的 Spring 服务"
description: "沿一次 Spring AI 工具调用，检查模型提出的参数、Java 端的验证和交给模型的返回值。"
pubDate: 2026-11-18
updatedDate: "2026-12-26"
tags: ["Spring AI", "Tool Calling", "Spring Boot", "Java"]
featured: false
draft: false
---

顾客要查今天的订单进度，最可靠的答案在订单服务里。把查询封装成一个 Java 方法，让模型提出调用请求，再由应用检查权限、执行查询并决定哪些字段能出现在答复里。

假设 Alice 能查自己的 A-1001。只改最后一位，A-1002 就是同租户里 Bob 的订单了。两个编号都符合格式，谁有权看这张单，得由服务端拿登录身份去查。

[下载本地练习包](/downloads/spring-labs-35d625af.zip)，进入解压后含 `pom.xml` 的目录，用 JDK 17、Maven 3.9 运行 `mvn "-Dtest=ToolsTest" test`。首次运行会下载依赖。五项测试都不需要 API 密钥。其中一项通过模拟模型调用注册好的工具。看 `ToolsTest` 里三个失败的查单请求。别人的 A-1002、另一个租户的 B-1001 和不存在的 A-9999 都得到 `Order unavailable`。这样就不会从报错措辞里看出哪个订单确实存在。

## 流程

1. Alice 问“订单 A-1001 到哪了？”
2. 模型提出调用 `getOrder({ "orderId": "A-1001" })`。
3. Spring AI 调用注册的 Java 方法。方法用登录身份和订单号去查，练习数据里这笔订单的状态是 `packed`。
4. 工具结果交回模型。答复可以说“已经打包”，还不能说“已经送达”。

第二步只有订单号。第三步却要知道登录人是 Alice。这个名字从哪里来？

## 一个只读例子

把下面的两个公开类型分别放进 `Order.java` 和 `ScopedOrderTools.java`。练习包已开启编译选项 `-parameters`，并检查工具的输入字段只有 `orderId`。后文的校验片段和简写的 `answer` 用来对照阅读，同一个类里只保留一个同签名方法。

`UserContext` 来自服务端验证过的登录身份，提供租户 ID 和用户 ID。示例假定已有 `OrderRepository`，查询方法把租户、订单所有者和订单号同时写进条件，返回 `Optional<Order>`。每次请求创建独立的工具实例，不把当前用户放进共享 Bean。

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

工具描述也是提示词的一部分。写清它做什么、返回什么、什么时候用。把“查询收货地址”写成“处理地址”，光看描述就很难判断它会不会改动订单。

## 接进 ChatClient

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

注册时，Spring AI 把工具名、用途和参数格式（schema）交给模型。模型选中 `getOrder` 时，Spring AI 在应用里执行对应的方法，把结果带回下一轮对话。练习包的模拟模型能验证这段调用，真实模型是否会选对工具还得另测。

## 该有的护栏

### 先只读

从不能改状态的方法开始：`getOrder`、`getShipmentEta`、`searchKnowledgeBase`。写操作要另一套设计：用户确认、幂等键、审计日志；破坏性操作必须有明确的人工确认。

### 参数校验

模型可能传来 `null`、空串或其他租户的订单号。查库前先挡住格式不合格的输入。租户和所有者要在查询时一起核对。

```java
if (orderId == null || !orderId.matches("[A-Z]-[0-9]{4}")) {
  throw new IllegalArgumentException("Invalid order ID");
}
```

用练习包里的 `a-1001` 试一下。小写字母过不了这道检查，查库次数应为零。换成 `A-1002`，格式过关了，Alice 仍然看不到 Bob 的订单。

### 授权在工具里，不在提示词里

再翻到 `ToolsTest`，看它检查了哪些参数名。模型可以填的是 `orderId`。`tenantId` 和 `userId` 都由应用从已验证的登录身份取得。

一个实用做法是把调用者上下文绑在工具外面：

```java
public String answer(String question, UserContext user) {
  return chatClient.prompt()
      .tools(new ScopedOrderTools(orders, user))
      .user(question)
      .call()
      .content();
}
```

授权依赖底层查询执行这三个条件。用同一个已登录用户分别查询自己的订单、同租户他人的订单、另一租户的订单和不存在的订单。只有第一项应返回订单。后三项都返回相同的不可用提示，避免通过错误信息暴露订单是否存在。

### 结果别太大

这次 `Order` 只带订单号、状态和预计送达日。查进度用不上收件人的电话，也用不上同一账号的其他订单。字段越少，带回模型的文字也越少。

### 记录调用

记工具名、脱敏后的参数、耗时、结果状态。默认别记密钥和完整 prompt。出问题时，工具调用就是“它为什么这么干”的审计线索。

## 测试

先直接测工具，它就是普通 Java：

```java
@Test
void rejectsUnknownOrder() {
  assertThrows(IllegalArgumentException.class, () -> tools.getOrder("A-9999"));
}
```

再测模型集成：用一小批 prompt，断言“调对了工具、参数对、没调不该调的工具”，不要断言最终答案的措辞。

## 边界

把 `orderId` 改成 `id`，再给模型一个按客户号查询的工具。拿同一句“帮我查 A-1001”重试，看它选中哪个方法、把编号传给谁。工具越加越多时，拿这些误选记录决定哪些该改名、哪些该按任务分开。

一次工具调用还要多走一趟模型请求。页面若已有确定的订单号，只差显示状态，直接调用订单服务就能办完。更要紧的是，工具写入成功后，模型那一趟仍可能失败。两边没有共同事务，重试前要能认出已经办过的操作，必要时还要能撤销。

## 我用的规则

只要一个工具能改钱、改权限或造成不可逆状态，它就不进模型的工具列表，除非有确认步骤。只读工具也可能泄露数据。上线前要验证访问范围，限制返回字段和调用次数。

RAG 和工具调用是互补的：先检索制度文档，再查订单事实，最后让模型解释。下一篇对比 Spring AI 和 LangChain4j。

## 相关阅读

- [在现有 Spring Boot 项目里加 RAG](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [用 SSE 流式返回 LLM 响应](/zh/blog/streaming-llm-responses-spring-boot-sse/)
- [Spring AI 还是 LangChain4j](/zh/blog/spring-ai-vs-langchain4j/)

## 读后有感

“还能不能改地址？”这句话里，我最怕漏掉那个“能”字。查订单顺手把改址也办了，演示时少写一个方法，轮到我收件，没准得多跑一趟。

## 思考

顾客问“寄到公司方便吗”，账号里正好存着公司地址。假设订单归本人，工具能查配送范围，也能改址。列出此刻可以发出的调用，再写一句话，让顾客知道点头以后会发生什么。
