---
title: "构造跨租户隔离的工具缓存键"
description: "两家公司都叫它订单 42，缓存可得分清东家。两家店都可能有 SKU 17。缓存键要包括租户、商品和币种；用 record 保留各字段边界，避免拼接字符串时产生碰撞。"
pubDate: "2026-07-30"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-30，实际撰写并上线于 2026-12-12。

两家店卖同一款商品，报价币种也一样，协议价却可能不同。缓存键里漏了租户，一个完全正常的命中也会把另一家店的价格送给当前用户。

## 运行实验

将示例保存为 `ToolCacheKey.java`，用 JDK 17 执行 `java ToolCacheKey.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class ToolCacheKey {
  static boolean same(String tenant, String currency) {
    record Key(String tenant, String sku, String currency) {}
    return new Key("A", "17", "EUR").equals(new Key(tenant, "17", currency));
  }

  public static void main(String[] args) {
    var actual1 = same("A", "EUR");
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = same("B", "EUR");
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
true
false
```

record 的相等判断覆盖全部组件。SKU 与币种相同、租户不同的两个键仍会产生缓存未命中。

## 参考资料

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- 2026-07-28 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## 读后有感

把同一个商品的币种换成美元。若业务还支持合同价，哪一个合同版本字段也应当进入缓存键？

## 思考

同一个租户内，哪些工具结果还需按用户区分？
