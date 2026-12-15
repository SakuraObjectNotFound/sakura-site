---
title: "只把工具回复中需要的字段送回模型"
description: "工具回了一大包，模型其实只点了一小份。客户只问发货进度。服务端对象还含内部批注，直接序列化会扩大上下文。按输出契约挑字段，并区分缺失和空字符串。"
pubDate: "2026-07-29"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-29，实际撰写并上线于 2026-12-12。

订单查询一次返回十来个字段，客服回复可能只需要状态和预计到达时间。把要给模型的字段写成一份短清单，内部备注就不会跟着每次查询一路走到答复里。

## 运行实验

将示例保存为 `ToolProjection.java`，用 JDK 17 执行 `java ToolProjection.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class ToolProjection {
  static Map<String, String> project(Map<String, String> row) {
    var out = new LinkedHashMap<String, String>();
    for (String k : List.of("status", "eta")) if (row.containsKey(k)) out.put(k, row.get(k));
    return out;
  }

  public static void main(String[] args) {
    var actual1 = project(Map.of("status", "sent", "memo", "x"));
    if (!Objects.equals(actual1, Map.of("status", "sent")))
      throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = project(Map.of("eta", ""));
    if (!Objects.equals(actual2, Map.of("eta", ""))) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
{status=sent}
{eta=}
```

第一个对象里的 memo 没有进入投影。第二个对象保留空的 eta，方便界面区分“已查尚无时间”和“没有这个字段”。

## 参考资料

- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- 2026-07-28 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## 读后有感

给模拟响应增加一个供应商调试字段。投影结果是否保持相同？这个回归样本能防止服务端升级无意扩大模型上下文。

## 思考

界面需要的字段和模型需要的字段应该共用契约吗？
