---
title: "Java 后端作品怎么测积压？让第四份导出申请有个回音"
description: "用 JDK 17 跑一个只有一名工人的线程池，暂停第一份报表，观察排队数、拒绝和完成记录。"
pubDate: "2026-12-27"
ai: {"kind": "roles"}
tags: ["AI", "Java", "Backend"]
featured: false
draft: false
---

导出按钮点了四次，页面弹出四次“已受理”。下载列表里后来只有三个文件。再点一遍，可能补回第四份，也可能明天早上收到两份。

这是一道给 Java 后端个人作品编的故障题。给每份导出申请编个号，先去后台找第四号的去向。练习里可以让 AI 帮忙写一段提交任务的代码，但先别告诉它丢了哪份，拿下面的程序给它做一次验收。

## 在第一份报表上按暂停

想测排队，平日里跑得飞快的空任务反而不方便。第二号还没送进来，第一号已经完工，队伍永远排不起来。让第一号开工之后等一个信号。办事的人只有一位，等候区刚好摆两把椅子。等第二、三、四号都来过，才发信号让第一号继续。

把程序存成 `QueueDesk.java`，在装有 JDK 17 的本地目录里运行 `java QueueDesk.java`。每次只打几行字，代替实际生成文件。程序用两个 `CountDownLatch` 传话，一个告诉主线程“第一号已经开工”，一个让第一号等到放行。这样就不用猜机器跑多快，也不必让程序睡上几秒撞运气。

```java
import java.util.concurrent.*;

public class QueueDesk {
    public static void main(String[] args) throws InterruptedException {
        var pool = new ThreadPoolExecutor(1, 1, 0L, TimeUnit.SECONDS,
                new ArrayBlockingQueue<>(2),
                new ThreadPoolExecutor.AbortPolicy());
        var started = new CountDownLatch(1);
        var release = new CountDownLatch(1);
        try {
            pool.execute(() -> {
                started.countDown();
                try {
                    release.await();
                    System.out.println("done 1");
                } catch (InterruptedException ex) {
                    Thread.currentThread().interrupt();
                }
            });
            started.await();
            for (int n = 2; n <= 4; n++) {
                int id = n;
                try {
                    pool.execute(() -> System.out.println("done " + id));
                    System.out.println("queued " + pool.getQueue().size());
                } catch (RejectedExecutionException ex) {
                    System.out.println("rejected " + id);
                }
            }
        } finally {
            release.countDown();
            pool.shutdown();
        }
        if (!pool.awaitTermination(5, TimeUnit.SECONDS)) {
            System.out.println("still running");
        }
    }
}
```

先看输出的前三行。`queued 1` 说明一份在等，接着 `queued 2`，再往下是 `rejected 4`。数字一和二是等候人数，四却是申请编号。日志里拿一个没有名字的数字写到底，值班的人就得自己回代码里猜单位。

放行以后才有 `done 1`、`done 2`、`done 3`。四份尝试里三份在这个进程里跑完，一份明确被拒。要是接口把异常接住，打印一句“稍后处理”，转身仍给页面发“已受理”，桌上的账就和开头对上了。真实出口应把未接收的状态交给调用方，页面才能决定如何提醒用户。一次提交成功也只证明执行器收了活，文件生成成功得另有回执。

读一遍构造线程池的那行字。开头两个一，分别规定核心线程数和最大线程数，这里把它们设成一样。后面的零秒用于空闲线程的存活时间设置，按默认配置只管超过核心数的线程。这个池子连第二个工人都没有，改那几个秒数不会叫第一份报表早点做完。最后一个参数才规定排满以后怎么办。这里选了抛出异常，主线程接住它，还能走到放行那一步。

## 看两张拍摄时间不同的照片

趁第一号没放行，给线程池记一笔。一份在执行，两份在排队，完成零份，拒绝一份。等三行完成记录全出来再拍，队列长度变成零。假设监控每分钟才来拍一次，恰好第二张落在采样点，只看这张还能找到那次拒绝吗？

给演示页另放一个累计拒绝计数，标清从哪次启动开始统计。给每个成功提交的任务记下提交和开工的时刻，用同一进程里的单调时钟算这段等待时长。任务结束再记一笔，分清等候慢和干活慢。拍照时读取队列长度够用了，真要决定收不收，仍看提交结果。多个请求一起进来，每个人都可能在最后一把椅子空着的时候瞧过它。

## 再添一把椅子

只把 `ArrayBlockingQueue<>(2)` 里的二改成三。先不动线程数。本地用 JDK 17 跑这两个版本，第二版第三行变成 `queued 3`，末尾多了 `done 4`。第四号得到了位置，仍得等前面三份办完。程序没有模拟报表大小，也没有测每秒能出几份文件。把“少拒了一次”写成“吞吐量提高了三分之一”，评审只要问一句用了多少秒，这张漂亮的成绩单就得重印。

还有一件事要留在作品说明里。这里的椅子都摆在进程内存里。进程在放行之前退出，等候名单也就跟着消失。要承诺重启后还能查到任务，得另外设计持久记录、恢复办法和防重机制。小程序先把它能回答的问题答好，第四号是排上了，还是当场就没收。

## 资料来源

- [Oracle JDK 17 线程池的排队与拒绝策略](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
- [Oracle JDK 17 有界数组队列](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/ArrayBlockingQueue.html)
- [Oracle JDK 17 计数门闩](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/concurrent/CountDownLatch.html)

## 读后有感

我喜欢第一号在这里等一等。写程序时总嫌它慢，这回多等的那一会儿，刚好够人走到队尾，数清还有几个人没拿到东西。

## 思考

准备把拒绝策略改成让提交任务的线程自己执行。第一号还在等，第四号只负责打印一行字。你预计哪一行有机会跑到 `done 1` 前面？如果第四号也要等同一个放行信号，谁还能走到放行那一行？
