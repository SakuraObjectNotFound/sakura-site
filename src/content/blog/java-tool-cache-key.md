---
title: "Build tenant-aware tool cache keys"
description: "Two tenants both have order 42. The cache needs a surname. Two shops may both stock SKU 17. Include tenant, SKU and currency in the lookup key. A record keeps field boundaries intact."
pubDate: "2026-07-30"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Tool Calling"]
summaryZh: "两家公司都叫它订单 42，缓存可得分清东家。两家店都可能有 SKU 17。缓存键要包括租户、商品和币种；用 record 保留各字段边界，避免拼接字符串时产生碰撞。"
---

> Series date 2026-07-30. Written and first posted on 12 December 2026.

Two shops quote the same product in the same currency under different agreements. Include the tenant in the cache key so a perfectly ordinary hit returns a price belonging to the right shop.

## Run the experiment

Save the example as `ToolCacheKey.java` and run `java ToolCacheKey.java` with JDK 17. Both cases run locally. A failed assertion reports the value observed.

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

## Interpret the results

```text
true
false
```

Record equality checks every component. Identical SKU and currency still miss when the tenant changes.

## Can two customers share a cached quote?

Tenant A displays item 17 in euros. Two shoppers share a catalog, but only one receives a member discount. Cache the first shopper's final quote and attempt a lookup for the other shopper.

Insert this block just before the closing brace of the original `main` method and rerun the file. [Download all 102 complete examples and expected outputs (ZIP)](/downloads/sakura-java-labs-20261215.zip)

```java
record Quote(String tenant, String sku, String currency, String account, int revision) {}
var saved = new Quote("A","17","EUR","member",4);
var cache = Map.of(saved, 900);
for (String user : List.of("member","guest")) {
    var key = new Quote("A","17","EUR",user,4);
    System.out.println(same("A","EUR") + " " + cache.getOrDefault(key, -1));
}
System.out.println(cache.containsKey(new Quote("A","17","EUR","member",5)));
```

**Additional output**

```text
true 900
true -1
false
```

The three-field comparison matches both shoppers. The extended key returns 900 cents only for the first. Minus one marks a miss here. Changing the pricing revision to five also forces a fresh quote for that same shopper.

Cache shared catalog prices separately from personal adjustments. Derive account identity from the verified session and check current access on a cache hit. A matching key alone grants no permission.

## Dated sources

- [Project a tool reply onto the fields needed for an answer](/blog/java-tool-projection/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- 2026-07-28 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## Reflection

Change the currency for the same SKU. If contract prices are supported, which contract revision must join the key?

## A question to consider

Which tool results need user-level isolation within one tenant?
