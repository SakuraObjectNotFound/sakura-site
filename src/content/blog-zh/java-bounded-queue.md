---
title: "Java 线程池的队列要开多大？从第六个任务被拒绝说起"
description: "给线程池两个工作线程和三个排队位置，跟踪第六个任务的去向，再从等待时限反推队列容量。"
pubDate: "2026-12-15"
tags: ["技术长文","Java","Concurrency","Latency"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

如果一个生成摘要的接口花两秒处理请求，用户愿意等三秒，线程池后面排一千个任务合适吗？刚加入队列的请求或许还在礼貌地等，屏幕前的人早就关了标签页。

我想先造一个比线上安静得多的现场。Java 17，两个工作线程，三个排队位置，所有任务都得等我开门。第六个任务到达时，没有调度时机和机器快慢可供推诿。把这个瞬间固定住，再来讨论容量和超时。

## 别靠睡眠碰运气

把程序保存成 `QueueLab.java`，用 JDK 17 运行 `java QueueLab.java`。两个计数门闩各管一件事。`began` 让提交者等到两名工人都开始执行，`gate` 把他们留在岗位上，直到检查结束。等待启动的五秒只是为了让异常环境能及时退出。

```java
import java.util.concurrent.*;

public class QueueLab {
    public static void main(String[] args) throws Exception {
        var gate = new CountDownLatch(1);
        var began = new CountDownLatch(2);
        var pool = new ThreadPoolExecutor(2, 2, 0, TimeUnit.SECONDS,
            new ArrayBlockingQueue<Runnable>(3),
            new ThreadPoolExecutor.AbortPolicy());
        Runnable work = () -> {
            began.countDown();
            try {
                gate.await();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        };
        try {
            pool.execute(work);
            pool.execute(work);
            if (!began.await(5, TimeUnit.SECONDS)) throw new AssertionError();
            for (int i = 0; i < 3; i++) pool.execute(work);
            System.out.println("queued=" + pool.getQueue().size());
            try {
                pool.execute(work);
                throw new AssertionError("sixth task accepted");
            } catch (RejectedExecutionException expected) {
                System.out.println("rejected=6");
            }
        } finally {
            gate.countDown();
            pool.shutdown();
            if (!pool.awaitTermination(5, TimeUnit.SECONDS)) pool.shutdownNow();
        }
    }
}
```

我在 OpenJDK 17 上运行得到如下结果。

```text
queued=3
rejected=6
```

最后的 6 是任务序号，总共只拒绝了一次。代码里的两个断言值得留下。假如工人没有成功就位，或第六个任务居然被接受，程序会直接报错。若把 `gate.countDown()` 藏在正常路径末尾，一旦断言失败，留下的工作线程可能让进程迟迟不退。清理动作放进 `finally`，这次实验才能放心反复跑。

## 把最大线程数改成四，再猜一次

线程池收到任务时，核心线程数以下优先新建工作线程。达到核心数后，通常先试入队。队列放不下时，才尝试把工作线程增加到最大值。两边都没位置，或者池已经关闭，任务才交给拒绝策略。

所以只把构造器里的第二个 2 改成 4，其他都不改，第六个任务有机会直接交给第三个工作线程。原来那条断言就该报错。排在队列里的第三号任务还在等，第六号却可能先开工。队列本身先进先出，整个线程池的开始顺序仍然可能不同。

反过来，若换成几乎装不满的队列，调高最大线程数可能一直看不到效果。新任务顺利排进去了，线程池就少了扩大队伍的理由。此时最醒目的监控值可能是还剩很多线程名额，最该看的却是排在队头的任务已经多大年纪。

## 从三秒预算往回算

回到摘要服务。做一个刻意简单的估算，两个线程都刚接到活，每份工作正好两秒，忽略调度和网络。此时再来三份。

| 请求 | 预计开始 | 预计完成 |
|---|---:|---:|
| 正在运行的两份 | 第 0 秒 | 第 2 秒 |
| 队列第 1、2 份 | 第 2 秒 | 第 4 秒 |
| 队列第 3 份 | 第 4 秒 | 第 6 秒 |

即使队列只开一个位置，这一刻接下的那一份也赶不上三秒。要是两名工人都已经快做完，答案又会不同。容量是内存和突发流量的边界，不能单靠它保证截止时间。

我会把每次请求的到期时刻传到实际执行处，记录入队、开工、结束和调用方放弃的时间。开工时重新算剩余预算，已经来不及就尽早结束。下游调用还得有自己的超时和取消约定。前端断开连接，正在计算的任务不会凭空消失。

## 拒绝以后，谁替你干活

示例用 `AbortPolicy`，让提交处明确拿到拒绝异常。同步接口可以把过载变成短而明确的失败，提示稍后重试。对于允许延后完成的长任务，更合适的选择可能是持久化任务并返回可查询的编号。两种接口对「已接受」的承诺差别很大。

`CallerRunsPolicy` 在执行器仍运行时，能让提交线程自己执行任务。若提交者是一个可以放慢的批处理循环，这会自然降低提交速度。若它负责网络事件循环，一份两秒的摘要就可能拖住许多无关连接。执行器关闭时，这个策略还会丢弃任务，不能拿它当可靠投递凭证。

我会分开画拒绝次数、入队到开工的分位数和真正完成的工作量。只盯着已完成请求的平均耗时，系统把慢请求全拒掉时，曲线甚至会显得格外健康。

## 资料与延伸阅读

[Java 17 线程池策略](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html) · [计数门闩](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/CountDownLatch.html)

[跨步骤传递截止时间](/zh/blog/java-retry-capacity/#case-java-workflow-step-deadline) · [端到端 p95 的口径](/zh/blog/java-rag-tail-latency/)

## 读后有感

第六个任务进不来，添把椅子就能让它坐下。可前面还排着三位，真轮到它，用户没准已经关了页面。添椅子之前，我想先问问正在干活的那两位，还得忙多久？

## 思考

这次固定两个工人，按到达顺序排队。两人刚开工，队里已有三项，第六项刚好坐上新添的椅子，此后没有新任务。每项都跑两秒，不计调度开销。第六项第几秒能开工？若用户只肯排两秒，还接吗？
