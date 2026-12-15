---
title: "用版本号发现两个标签页同时写会话"
description: "左边标签页刚说完，右边已经抢着改结局。两个浏览器同时读到版本 7。第一个写入后推进版本，第二个需要重新读取。示例用原子变量模拟数据库里的带版本条件更新。"
pubDate: "2026-10-26"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-26，实际撰写并上线于 2026-12-12。

浏览器的两个标签页都打开了第 7 版会话。第一个标签已经保存，第二个还拿着原来的草稿。把读到的版本随保存请求带回去，服务器就能区分新修改和迟到的覆盖。

## 运行实验

将示例保存为 `SessionOptimistic.java`，用 JDK 17 执行 `java SessionOptimistic.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public class SessionOptimistic {
  static boolean append(AtomicInteger revision, int expected) {
    return revision.compareAndSet(expected, expected + 1);
  }

  public static void main(String[] args) {
    var actual1 = append(new AtomicInteger(7), 7);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = append(new AtomicInteger(8), 7);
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

版本正好为 7 的记录可推进到 8。实际已经为 8 时，不会替过期客户端覆写新内容。

## 刷新版本号以后，能直接重发旧消息吗

两个标签页都读到了第七版。甲改了收货城市，乙还在回答旧城市的配送时间。让甲先落笔，再让乙沿用旧版本提交，最后模拟一次只刷新版本号的重试。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var revision = new AtomicInteger(7);
int a = revision.get(), b = revision.get();
System.out.println(append(revision, a));
System.out.println(append(revision, b));
int refreshed = revision.get();
System.out.println(refreshed + " " + append(revision, refreshed));
System.out.println(revision.get());
```

**新增输出**

```text
true
false
8 true
9
```

第一次提交把版本推进到八，第二次仍期待七，更新失败。刷新后乙技术上能写进第九版，配送时间却可能仍指向旧城市。版本比较只能发现期间有人改过数据，无法判断旧答案是否仍适用。

冲突时读取新增消息，核对旧回答依赖的城市、商品和用户问题。依赖变化就重算或开分支。真实存储还要让消息写入和版本递增作为一次操作完成。

## 参考资料

- [从指定轮次复制一个会话分支](/zh/blog/java-session-branch/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

让两个线程都拿着同一个期望版本更新同一实例。只有一次应成功，失败的一方必须重新读取，不能盲目加一重试。

## 思考

更新冲突后，什么条件下能自动合并两条消息？
