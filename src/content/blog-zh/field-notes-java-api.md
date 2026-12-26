---
title: "累计字节数突然变成负数，应该查哪次加法？"
description: "两个合法文件长度相加后超出 int 上限。在 Java 17 中对比三种计数方式，定位溢出的那一步。"
pubDate: "2026-12-12"
updatedDate: "2026-12-18"
tags: ["Java", "Java 17", "Testing"]
draft: false
featured: false
---

分片上传的最后一次回调带回 600,000,000 字节。前面已经收了 1,800,000,000 字节。两个值单独打印都正常，合计却变成了负数。先把文件读写放在一边，这个故障只需要两行输入。

## 在哪一步把类型改成 long

把下面的代码保存成 `ByteCount.java`，用 JDK 17 执行 `java ByteCount.java`。先盖住输出，判断哪一行会报错。

```java
class ByteCount {
    public static void main(String[] args) {
        int received = 1_800_000_000, chunk = 600_000_000;
        long late = received + chunk;
        System.out.println(late);
        System.out.println((long) received + chunk);
        try {
            System.out.println(Math.addExact(received, chunk));
        } catch (ArithmeticException e) {
            System.out.println("overflow");
        }
    }
}
```

```text
-1894967296
2400000000
overflow
```

两笔加起来是 2,400,000,000，超过了 `int` 的最大值 2,147,483,647。第一行等号右边两个数都是 `int`，算完只留下低 32 位。按有符号整数读回来，相当于 `2,400,000,000 − 4,294,967,296 = −1,894,967,296`。`long late` 一字不差地收下了这个负数。

第二行把 `(long)` 放在 `received` 前面，动手相加时就用上了 `long`。第三行要求结果必须装进 `int`，`Math.addExact` 发现装不下，抛出异常，程序才打印 `overflow`。

## 给接口选一个承诺

如果协议允许文件超过 2 GiB，我会把累计值、接口字段和数据库列一起检查。只改内部变量，返回 JSON 时再转换成 int，负数还会回来。如果外部协议规定了 int 上限，就在接收分片前校验新总量，失败时保持原计数，返回能解释限制的错误。

再测一次边界。把 `received` 设成 `Integer.MAX_VALUE - 1`，分两次分别加 1 和 2。前者应保留最大值，后者应走超限分支。两次测试从相同的初始状态开始。

## 复查材料

[对照 Commons Math 的三个小整数样本](/zh/labs/java-api/?case=java-api-arithmeticutils-addandcheck) · [Java 17 · Math.addExact](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html#addExact(int,int))

## 先决定溢出时还能不能重试

拿 [addAndCheck 的三个小整数](/zh/labs/java-api/?case=java-api-arithmeticutils-addandcheck) 做起点，把最后一行改成 `ArithmeticUtils.addAndCheck(Long.MAX_VALUE, 1L)`。原来的 `show` 等不到参数，异常会打断整段程序。想验证失败后能继续上传，就得把断言移到计数器外面。

例如把已接收量设成 10，先尝试加上 `Long.MAX_VALUE`。捕获异常后重新读一次，数值仍应是 10。然后再传 5 个字节，结果必须是 15。这三步能区分两种实现，一种先计算再提交，另一种先改了状态才发现加法失败。

## 读后有感

读到 `long total = a + b`，我差点就被左边那个大字眼哄过去了。把等号左边遮住，单看右边两个数怎么加，这个负数倒交代得挺老实。

## 思考

你把 total 加宽了，同一个上传回调却来了两次。怎样用一条小测试，分清算错了和算重了？
