---
title: "精确测试会话记忆的到期边界"
description: "记忆说好十点过期，十点整还记得吗？将当前时间作为参数传入，便于复现到期前一秒与恰好到期的区别。在应用读取层使用同一规则，缓存清理可以稍后执行。"
pubDate: "2026-10-29"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-29，实际撰写并上线于 2026-12-12。

会话记录写着到 100 时过期，前端恰好在 100 来读。比起睡一秒再试，不如把当前时刻作为输入，让测试直接站在到期前和到期的那一刻。

## 运行实验

将示例保存为 `SessionExpiry.java`，用 JDK 17 执行 `java SessionExpiry.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionExpiry {
  static boolean live(long expires, long now) {
    return now < expires;
  }

  public static void main(String[] args) {
    var actual1 = live(100, 99);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = live(100, 100);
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

99 早于 100，仍可读取。到达 100 的同一刻即失效，边界只由一个比较决定。

## 回答开始时还有效，发出时已经过期

临时记忆在第 100 秒到期。请求第 98 秒进入，第 99 秒开始生成，第 101 秒才准备发送。团队如果分别选择请求开始和输出时刻作为检查点，同一轮会得到怎样的决定？

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
long expires = 100, arrival = 98;
boolean admitted = live(expires, arrival);
for (long event : new long[]{99,100,101}) {
    boolean deliver = admitted && live(expires, event);
    System.out.println(event + " " + admitted + " " + deliver);
}
```

**新增输出**

```text
99 true true
100 true false
101 true false
```

第二列把请求开始时的判断一直带到最后。第三列在每个事件上重算，恰好第 100 秒就停止放行。若到期意味着不能再展示相关信息，光在读取记忆时检查一次，覆盖不了排队与生成花掉的时间。

先明确到期约束的是读取、展示还是两者。需要持续有效的场景还要考虑流式输出，已发出的片段无法追回。测试时直接传入事件时间，不必真的等一百秒。

## 参考资料

- [让工具确认绑定到具体参数](/zh/blog/java-session-approval/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

把两台机器的时钟分别拨快和拨慢。决定到期的一方应使用可信的服务端时间，测试则注入固定时刻。

## 思考

用户在到期前开始、到期后结束的一轮对话如何处理？
