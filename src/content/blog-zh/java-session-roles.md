---
title: "从会话日志投影面向用户的文本"
description: "后台的舞台提示，不必全念给观众听。同一日志里可以同时出现助手正文和工具调试消息。以消息类型为投影条件，明确选择对用户展示的文本，新增类型默认留在内部。"
pubDate: "2026-10-25"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-25，实际撰写并上线于 2026-12-12。

会话日志同时留下了助手的回答和工具的调试信息。页面只该从约定可见的类型里取文字。先决定哪一条属于读者，再把这条记录交给渲染器。

## 运行实验

将示例保存为 `SessionRoles.java`，用 JDK 17 执行 `java SessionRoles.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionRoles {
  static String visible(String kind, String body) {
    return Set.of("user.text", "assistant.text").contains(kind) ? body : "";
  }

  public static void main(String[] args) {
    var actual1 = visible("assistant.text", "Done");
    if (!Objects.equals(actual1, "Done")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = visible("tool.debug", "details");
    if (!Objects.equals(actual2, "")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
Done

```

助手正文照常显示，工具调试类型投影为空。生产渲染还要单独做输出转义。

## 给回答留来源，把调试细节留在后台

一笔查询产生用户问题、调试行、工具结果和最终答复。读者希望点开公开说明核对答案。我们给最终答复单独关联一个可公开的来源标识，观察渲染时哪些记录会留下来。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
record Event(String id, String kind, String text) {}
var source = Map.of("m4", "guide-2");
for (var e : List.of(new Event("m1","user.text","When?"),
                     new Event("m2","tool.debug","trace"),
                     new Event("m3","tool.result","raw row"),
                     new Event("m4","assistant.text","Friday"))) {
    String body = visible(e.kind(), e.text());
    if (body.isEmpty()) continue;
    String ref = source.get(e.id());
    System.out.println(body + (ref == null ? "" : " [" + ref + "]"));
}
```

**新增输出**

```text
When?
Friday [guide-2]
```

第二、三条事件在拼接来源之前就退出了渲染。第四条使用自己的消息编号查到公开说明。这样即使中间又多一次工具调用，引用仍跟着对应回答走，靠数组下标配对则可能发生错位。

来源表也需要按读者权限筛选。导出对话时复用同一份公开视图，并用一条夹在正文中的调试事件测试，确认导出文件与页面展示一致。

## 参考资料

- [只把工具回复中需要的字段送回模型](/zh/blog/java-tool-projection/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

在序列中插入新的媒体部件类型。默认隐藏使兼容行为可预测，但上线新功能时要同时增加公开渲染测试。

## 思考

如何在公开渲染中保留工具结果的可追溯性？
