---
title: "Java 把向量交给线程池后，谁来关闭 Arena？"
description: "把问题缩到一个整数，用三次读取区分线程归属、内存段失效和正确的任务收尾。"
pubDate: "2026-12-21"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","FFM","Concurrency"]
featured: false
draft: false
---

向量检索服务有一个很小的优化。主线程把一批特征写进堆外内存，工作线程只接收指向那块数据的内存段。原来在主线程里能读的第一个数，交到线程池手里却抛出了异常。

[Inside Java 的这场演讲](https://inside.java/2026/12/21/beyond-java-vector-api/)讨论了向量计算怎样和外部函数与内存 API（FFM）配合。接在[上次的向量尾部练习](/zh/blog/java-vector-tail-dot-product/)后面，这回先把一个向量缩到一个整数。拿掉乘法和循环，剩下的问题就只有两个。谁能读？可以读到什么时候？

## 把三次读取排成确定的顺序

`Arena` 管着一批内存，`allocateFrom` 在里面放进整数 42，交回来一个 `MemorySegment`，工作线程凭它去读。看下面三个 `try`，先圈出各自结束的右花括号。走到那里，Java 就会关闭这一段 `try` 管的 arena。工作线程拿到手的内存段仍指向原来那块地方，手里没有另存一份 42。

程序用 JDK 22 正式版 FFM API。保存为 `ArenaTasks.java`，在空目录用 `javac --release 22 ArenaTasks.java` 编译，再用 `java ArenaTasks` 运行。这里用 JDK 25 执行了这两个命令。

```java
import java.lang.foreign.Arena;
import java.lang.foreign.MemorySegment;
import java.util.concurrent.*;
import static java.lang.foreign.ValueLayout.JAVA_INT;

public class ArenaTasks {
    static Future<Integer> read(ExecutorService pool, MemorySegment slice) {
        return pool.submit(() -> slice.get(JAVA_INT, 0));
    }

    static void expect(Future<Integer> f, Class<?> type) throws Exception {
        try {
            f.get(3, TimeUnit.SECONDS);
            throw new AssertionError("read succeeded");
        } catch (ExecutionException e) {
            if (!type.isInstance(e.getCause())) throw e;
            System.out.println(type.getSimpleName());
        }
    }

    public static void main(String[] args) throws Exception {
        try (var pool = Executors.newSingleThreadExecutor()) {
            try (var local = Arena.ofConfined()) {
                var s = local.allocateFrom(JAVA_INT, 42);
                expect(read(pool, s), WrongThreadException.class);
            }
            MemorySegment stale;
            try (var shared = Arena.ofShared()) {
                stale = shared.allocateFrom(JAVA_INT, 42);
            }
            expect(read(pool, stale), IllegalStateException.class);

            try (var shared = Arena.ofShared()) {
                var s = shared.allocateFrom(JAVA_INT, 42);
                int score = read(pool, s).get(3, TimeUnit.SECONDS);
                if (score != 42) throw new AssertionError(score);
                System.out.println(score);
            }
        }
    }
}
```

[下载本期三个练习的源码](/downloads/java-ai-workshops-20261221.zip) · `ArenaTasks.java`

三行输出依次是 `WrongThreadException`、`IllegalStateException` 和 `42`。前两次分别触发两类检查，第三次验证正常路径。

| 内存从哪里来 | 读取时的状态 | 结果 |
| --- | --- | --- |
| 主线程创建的 confined arena | 仍然打开，读者是工作线程 | 线程归属检查失败 |
| shared arena | 提交任务前已经关闭 | 生命周期检查失败 |
| shared arena | 取回结果后才关闭 | 读取成功 |

## 为什么要把第二个任务写在花括号外

假如在第二个 `try` 里面只提交读取任务，出了括号再等结果，工作线程读数和主线程关闭 arena 就会抢先后。工作线程若抢先读到 42，`expect` 反而会报 `read succeeded`，因为这场测试等的是一次失败。把提交也放在括号外，先关后读，才次次都能验到失效。

[MemorySegment](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/lang/foreign/MemorySegment.html) 对象此时仍由 `stale` 引用。[Arena 的生命周期约定](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/lang/foreign/Arena.html)决定这块内存能用到何时。保留 Java 引用本身延长不了访问期限。

另一个常被漏掉的细节是异常出现的位置。工作线程在读数据时失败，提交者调用 `get` 才拿到 `ExecutionException`。示例检查它的原因，因此换成其他异常时，测试仍然会失败。

## 把一个读者换成八个

假设每个任务都读一段向量，批次负责创建共享 arena。走正常路径时，批次应收齐八个结果再释放内存。若第三个任务先失败，可以记录这次异常，等剩余读者都退出后再把异常交给调用者。

示例里的三秒上限用来防止练习一直等待。在线上，等待超时只说明调用者停止等待。即使取消任务，也要确认读者确实已退出。可以让批次持有独立的执行器，在释放 arena 前停止接收任务并等待执行器终止。共用长驻线程池时，单独追踪这一批读者的结束信号。

## 读后有感

请求超时就像会议散场，借出去的资料可能还在最后一位读者手上。我会在图上把每个读者都连到这块内存，再标明哪个批次负责收尾。最值得顺着线多走一遍的，是有个任务提前报错的那条路。

## 思考

调用方到了 100 毫秒就得返回超时，最后一个读者还要 20 毫秒。谁来替它保管 Arena，看到什么信号才能关掉？
