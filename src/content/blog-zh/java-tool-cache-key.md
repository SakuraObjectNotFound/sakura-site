---
title: "构造跨租户隔离的工具缓存键"
description: "两家公司都叫它订单 42，缓存可得分清东家。两家店都可能有 SKU 17。缓存键要包括租户、商品和币种；用 record 保留各字段边界，避免拼接字符串时产生碰撞。"
pubDate: "2026-07-30"
updatedDate: 2026-12-15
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

## 同一家店的两位顾客，报价能共用吗

租户 A 的商品 17 统一用欧元展示。两位顾客看到的目录相同，一人有会员折扣，另一人没有。试着先缓存第一位的最终报价，再拿另一位的信息去读取。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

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

**新增输出**

```text
true 900
true -1
false
```

前面的三字段检查对两人都为真。扩展键只让第一人命中九百分，负一在这里代表没有条目。最后一行把价格修订号改成五，即使是同一人也要重新报价。两种变化需要在不同维度上隔离。

能共用的目录价和结算时的个人优惠可以分层缓存。实际账户标识取自已验证的会话，命中缓存后仍按当前权限判断能否展示，别把缓存键当成访问许可。

## 参考资料

- [只把工具回复中需要的字段送回模型](/zh/blog/java-tool-projection/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- 2026-07-28 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## 读后有感

把同一个商品的币种换成美元。若业务还支持合同价，哪一个合同版本字段也应当进入缓存键？

## 思考

同一个租户内，哪些工具结果还需按用户区分？
