---
title: "只把工具回复中需要的字段送回模型"
description: "客户只问发货进度。服务端对象还含内部批注，直接序列化会扩大上下文。按输出契约挑字段，并区分缺失和空字符串。"
pubDate: "2026-07-29"
updatedDate: "2026-12-19"
tags: ["Java", "AI", "Tool Calling"]
firstPublished: 2026-12-12
---

订单查询一次返回十来个字段，客服回复可能只需要状态和预计到达时间。把要给模型的字段写成一份短清单，内部备注就不会跟着每次查询一路走到答复里。

## Java 17 · `java ToolProjection.java`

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

**输出**

```text
{status=sent}
{eta=}
```

第一个对象里的 memo 没有进入投影。第二个对象保留空的 eta，方便界面区分“已查尚无时间”和“没有这个字段”。

## 上游多加了三列，模型会看到哪些

配送工具原本只返回状态和到达时间。新版本加了仓库备注、界面颜色和内部编号。再模拟一个没有预计时间的订单，检查投影能否同时处理新增字段和缺失字段。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
var base = Map.of("status","sent","eta","Friday");
var extended = new HashMap<>(base);
extended.putAll(Map.of("note","shelf 2","color","blue","internalId","k9"));
System.out.println(project(extended).equals(project(base)));
System.out.println(project(extended));
System.out.println(project(Map.of("status","waiting")));
System.out.println(project(Map.of("eta","")));
```

**新增输出**

```text
true
{status=sent, eta=Friday}
{status=waiting}
{eta=}
```

投影在上游加列前后保持相同。第三行没有预计时间，第四行却包含一个空字符串。原函数按键是否存在决定复制，因此会保留这种差别。若把两个情况都渲染成“今天到”，用户会得到一条编出来的承诺。

先约定缺失、空白和合法日期各自的展示方式。界面颜色可以留给前端。对允许进入模型的状态值仍做枚举校验，避免上游在同名字段里塞入大段说明。

## 参考资料

- [从会话日志投影面向用户的文本](/zh/blog/java-session-roles/)
- [Java 17 · Map](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html)
- 版本背景 · 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)
- 2026-07-28 · [MCP · The 2026-07-28 Specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## 读后有感

给模拟响应增加一个供应商调试字段。投影结果是否保持相同？这个回归样本能防止服务端升级无意扩大模型上下文。

## 思考

界面需要的字段和模型需要的字段应该共用契约吗？
