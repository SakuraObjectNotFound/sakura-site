---
title: "控制多模态会话中的附件预算"
description: "图片说明和原图可能需要不同的传输预算。先从附件清单计算实际字节数，遇到溢出或负长度就拒绝该清单。模型 token 预算另计。"
pubDate: "2026-10-28"
updatedDate: "2026-12-12"
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-28，实际撰写并上线于 2026-12-12。

## 背景与做法

Spring AI 的 RC1 通信介绍了消息部件与会话记忆。下面单独验证应用自己承担的一项会话规则，便于在更换存储或 SDK 后保留相同的用户行为。

## 运行实验

将示例保存为 `SessionAttachments.java`，用 JDK 17 执行 `java SessionAttachments.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionAttachments {
  static boolean fits(List<Long> bytes, long cap) {
    if (cap < 0) return false;
    for (long n : bytes) {
      if (n < 0 || n > cap) return false;
      cap -= n;
    }
    return true;
  }

  public static void main(String[] args) {
    var actual1 = fits(List.of(4L, 6L), 10);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = fits(List.of(8L, 5L), 10);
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

从容量中逐笔扣减，比累加全部长度更容易防止溢出。8 加 5 在容量 10 时会在第二笔失败。

## 参考资料

- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

把一个附件长度改成负数。直接累加会让剩余预算虚增；这种元数据错误应在下载附件之前暴露。

## 思考

附件压缩前后的字节数应该分别用于什么限制？
