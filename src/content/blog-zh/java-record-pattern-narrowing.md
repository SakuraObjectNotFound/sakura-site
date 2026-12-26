---
title: "JDK 28 撤下原始类型模式预览，哪些 record 写法可以保留？"
description: "用跨过 Integer.MAX_VALUE 的文件偏移量做一次迁移练习。在 JDK 21 解构 record，再决定越界数据走哪条路径。"
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","JDK 21","JDK 28"]
featured: false
draft: false
---

假设你维护一个文件索引器。索引里的偏移量存成 `long`，一个老接口只接受 `int` 类型的起点。扫到 2,147,483,648 时，直接强转会得到 −2,147,483,648。这个负数在日志里很像“从文件头往前读”，真正的错误却发生在调用接口之前。

## 先对照 record 的声明

[Inside Java 在 12 月 8 日发出的迁移提醒](https://inside.java/2026/12/08/quality-heads-up/)指出，JDK 28 的早期访问构建从 build 27 起移除了原始类型模式预览。检查源代码时，先把模式里的类型和 record 声明并排摆好。

下面的 `Slice` 把起点和长度放在一起。`record` 声明里起点写的是 `long offset`，到 `instanceof` 那一行取出起点时，仍写 `long offset`。这种记录模式在 JDK 21 就已定稿，可以保留。

要是原来在取值这一步就用更窄的类型试探起点能否装进 `int`，把判断移到下一步。先拿到完整的 `long`，再决定要不要交给老接口。

## 用四个输入确认分流

存成 `OffsetRoute.java`，在 JDK 21 下执行 `java OffsetRoute.java`。示例只判断起点是否能交给老接口。文件长度、终点和剩余可读字节要由读文件的那一层再核对。

```java
public class OffsetRoute {
    record Slice(long offset, int length) {}

    static String route(Object value) {
        if (!(value instanceof Slice(long offset, int length))) return "SKIP";
        if (offset < 0 || length <= 0) return "INVALID";
        if (offset > Integer.MAX_VALUE) return "WIDE";
        return "LOCAL " + Math.toIntExact(offset);
    }

    public static void main(String[] args) {
        System.out.println(route(new Slice(-1, 1)));
        System.out.println(route(new Slice(Integer.MAX_VALUE, 1)));
        System.out.println(route(new Slice(1L + Integer.MAX_VALUE, 1)));
        System.out.println(route(null));
    }
}
```

四行分别是 `INVALID`、`LOCAL 2147483647`、`WIDE`、`SKIP`。第三个输入的 `1L` 很重要。改成 `1` 就会先把两个 `int` 操作数相加，溢出以后再赋给 `long`，这时测试会跑进负数分支。

把 `WIDE` 接到支持长偏移量的读取路径。若业务决定直接拒绝大文件，也要把“起点过大”和“输入为负数”分开统计，否则团队会把真实的大文件当成损坏的索引。

## 换早期构建时清理哪一层

同一个 JDK 功能版本内更换早期构建，旧的 class 文件可能仍能运行。以干净目录重编译产生这些类的模块，再编译使用它们的模块。把编译器和运行时各自的完整版本写进构建日志。上面的练习验证的是 JDK 21 已支持的替代写法。

## 读后有感

测最大值加一，连出题的人都得小心。要是造样本时先用窄类型做了加法，负数在进测试之前就到了。我会在入口打印原始偏移量，确认送来的是 2,147,483,648，再去查分流逻辑。

## 思考

老接口要求最后一个字节的位置也能放进 `int`。起点刚好是最大值，还要连读两个字节。你会把这次请求交给哪个接口？
