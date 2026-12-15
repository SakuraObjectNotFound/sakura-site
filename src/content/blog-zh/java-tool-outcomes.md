---
title: "把查询为空与服务超时分开回传"
description: "查无此人和电话没接通，回话可差远了。订单查无记录可以告诉用户核对编号；超时只说明这次查询没完成。保留上游状态，防止助手把临时故障写成业务结论。"
pubDate: "2026-07-14"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Tool Calling"]
---

> 系列编排日期为 2026-07-14，实际撰写并上线于 2026-12-12。

“查不到这张订单”和“还没查清这张订单”会让客服说出两句完全不同的话。为订单工具约定清楚空结果与超时的含义，模型才有机会给出合适的下一步。

## 运行实验

将示例保存为 `ToolOutcomes.java`，用 JDK 17 执行 `java ToolOutcomes.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class ToolOutcomes {
  static String outcome(int http) {
    return switch (http) {
      case 200 -> "found";
      case 404 -> "missing";
      case 504 -> "unavailable";
      default -> "unclassified";
    };
  }

  public static void main(String[] args) {
    var actual1 = outcome(404);
    if (!Objects.equals(actual1, "missing")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = outcome(504);
    if (!Objects.equals(actual2, "unavailable")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
missing
unavailable
```

404 只在此订单查询契约中代表查无记录。504 对应网关超时，订单是否存在仍待核实。

## 查询成功却没有记录，和超时差在哪

用户问今天有没有快递。列表接口正常返回空数组，另一轮查询却在网关超时。再加一条编号不存在的详情查询。把状态码与结果条数放在一起，试着写出三种用户能理解的回答。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
record Response(int http, int rows) {}
for (var response : List.of(new Response(200,0), new Response(200,2),
                            new Response(404,0), new Response(504,0))) {
    String state = outcome(response.http());
    if (response.http() == 200 && response.rows() == 0) state = "empty-list";
    System.out.println(state);
}
```

**新增输出**

```text
empty-list
found
missing
unavailable
```

第一行可以说“本次查询范围内没有快递”。第三行按本例详情接口约定表示编号未找到。第四行连结果都没拿到，无法据此宣布今天没有快递。零条记录在不同状态下能支持的结论相差很远。

先按各接口契约校验响应结构，再提供可展示的状态和下一步建议。成功响应若缺少必填列表，单独记录解析失败。重试只在请求适合重复且还有预算时进行。

## 参考资料

- [为一次用户请求分配工具次数](/zh/blog/java-tool-budget/)
- 2026-06-15 · [Spring AI · A Composable Tool-Calling Architecture](https://spring.io/blog/2026/06/15/spring-ai-composable-tool-calling/)

## 读后有感

为 403 单独增加一条规则。在面向用户的措辞中，哪些事实已知，哪些还需要经客服确认？

## 思考

哪些查询异常可以交给模型解释，哪些应该原样上报？
