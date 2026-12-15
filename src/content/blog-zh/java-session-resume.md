---
title: "重连时识别已经结束的生成轮次"
description: "断线前已经说了再见，重连后别再谢幕一次。用户刷新页面后，服务端可能已保存最终答案。先看持久化状态，为已完成轮次回放结果，避免重新付费生成同一条回复。"
pubDate: "2026-10-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-28，实际撰写并上线于 2026-12-12。

手机掉线时，模型可能还在写，也可能早已把最后一句存下来了。重连先读这一轮的持久化状态，再决定接着等还是直接回放，可以避免替同一个问题多开一次生成。

## 运行实验

将示例保存为 `SessionResume.java`，用 JDK 17 执行 `java SessionResume.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionResume {
  static String resume(String status) {
    return switch (status) {
      case "complete" -> "replay";
      case "running" -> "attach";
      case "failed" -> "show-error";
      default -> "inspect";
    };
  }

  public static void main(String[] args) {
    var actual1 = resume("complete");
    if (!Objects.equals(actual1, "replay")) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = resume("running");
    if (!Objects.equals(actual2, "attach")) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
replay
attach
```

持久化状态 complete 对应回放已存内容。running 对应尝试重新接入现有生成过程。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

如果运行状态仍写着 running 而旧进程已经退出，attach 必须有失联处理。增加租约或心跳后，再用故障注入验证恢复。

## 思考

怎样区分进程已停止和暂时没有输出？
