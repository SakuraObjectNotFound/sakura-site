---
title: "重连时识别已经结束的生成轮次"
description: "断线前已经说了再见，重连后别再谢幕一次。用户刷新页面后，服务端可能已保存最终答案。先看持久化状态，为已完成轮次回放结果，避免重新付费生成同一条回复。"
pubDate: "2026-10-28"
updatedDate: 2026-12-15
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

## 重连时看到“运行中”，还要等多久

浏览器断线重连时，服务器最后留下的状态是运行中。一次心跳刚到，另一次心跳已经沉默二十秒。给恢复策略加一个观察期限，看看什么时候应改为查询进度。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
long now = 120, grace = 15;
for (String status : List.of("running", "complete", "failed")) {
    for (long last : new long[]{118,100}) {
        String action = resume(status);
        if (action.equals("attach") && now - last > grace) action = "inspect";
        System.out.println(status + " " + (now - last) + " " + action);
    }
}
```

**新增输出**

```text
running 2 attach
running 20 inspect
complete 2 replay
complete 20 replay
failed 2 show-error
failed 20 show-error
```

只有运行中的旧心跳触发额外检查。完成状态已经给出了可回放的结论，失败状态也有明确去向。二十秒的沉默可能来自连接暂停或计算过慢，单凭沉默就重新生成会留下两个并行答案。

用同一轮次编号查询最后事件、生成任务状态和已保存的结束标记。观察期限要结合心跳间隔和延迟分布选取，示例里的十五秒只用于分开两个测试点。

## 参考资料

- [用事件序号识别会话回放的缺口](/zh/blog/java-session-sequence/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

如果运行状态仍写着 running 而旧进程已经退出，attach 必须有失联处理。增加租约或心跳后，再用故障注入验证恢复。

## 思考

怎样区分进程已停止和暂时没有输出？
