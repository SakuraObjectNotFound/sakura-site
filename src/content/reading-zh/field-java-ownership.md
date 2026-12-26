---
category: "technology"
weight: 31
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/ObjectInputFilter.html"
sourceDate: "2026-12-22"
title: "谁还能改这份数据，谁负责关掉资源"
description: "跑一段 Java 看清列表复制后还有谁能改订单，再区分从文件读出的值和需要关闭的资源。"
byline: "objectnotfound"
signal: "JEP 290 · JEP 415 · JEP 395 · JEP 431 · JEP 485 · JEP 390 · JEP 506 · JEP 421 · JEP 454"
sourceLabel: "对照文档 · JEP 290"
readBasis: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNote: "纸夹归我管，谁也别想再往里塞一张纸。得意早了，改数量的那支笔还在别人手上。轮到我在收据上签字，我想看一眼，交接那会儿这一栏究竟写的是二还是三。"
question: "订单转给后台生成收据后，顾客又改了地址。收据和发货单各该用哪个时刻的地址，谁来定下这条约定？"
---
一张订单交给后台出收据。前台又加了一行商品，还把第一行的数量从 2 改成 3。后台拿到的是列表副本。你猜它会印几行，第一行印几件？

打开终端，在空文件夹里运行 `java -version`。用 JDK 17 或 21，把下面的代码原样保存成 `Rows.java`，在同一个文件夹执行 `java Rows.java`。输出的第一个数是副本有几行，第二个数是副本第一行的数量。

```java
import java.util.*;

class Rows {
    static final class Line { int quantity = 2; }
    public static void main(String[] args) {
        var input = new ArrayList<Line>();
        input.add(new Line());
        var copy = List.copyOf(input);
        input.add(new Line());
        input.get(0).quantity++;
        System.out.println(copy.size() + " " + copy.get(0).quantity);
    }
}
```

这里印出 `1 3`。把两次修改分开看。`input.add` 往原清单添了一行，副本上仍是一行。`input.get(0).quantity++` 则找到第一行，在那件商品上把数量加了一。两份清单指向同一个 `Line`，后台再看，也就看见了 3。

收据要留下交接那一刻的 2，可以在交接时读出数量，把这个数存进一条新记录。只给原清单拍了张行号表，数量还会跟着变。

接下来沿着订单走三段。只需要解决收据问题，可以先看第一段。后面的例子各有适用的 JDK 版本。

## 交给下一段程序的是副本还是视图

<span id="case-052-jep-395"></span>

### JEP 395 · 记录类里的列表还会变化吗

即使组件引用是 final，它指向的列表仍可能变化。构造记录后修改调用方的原列表，再决定构造器要不要复制它。

给包含 `List<String>` 的记录传入可变列表，随后在原列表末尾加一个标签。若记录应表示快照，在构造时使用 `List.copyOf` 可以隔开这一处变化。

在开头那段程序里，紧接着 `var copy = List.copyOf(input);` 加一行 `copy.add(new Line());` 再跑。看到 `UnsupportedOperationException` 就找对地方了。不能往副本加一行，却能从副本读到别人改过的数量。删掉刚才加的那行，原来的 `1 3` 又会回来。

[Oracle · JDK 17 · Record Classes](https://docs.oracle.com/en/java/javase/17/language/records.html)

<span id="case-060-jep-431"></span>

### JEP 431 · 一个倒序视图改动了谁的列表

对可修改列表取 reversed 视图，再改动原列表。把视图与单独复制的一份列表并排观察，看看两位调用者眼中的数据怎样变化。

原列表先放 A、B，取倒序视图后再向原列表追加 C。视图首项会变成 C，此前做出的独立倒序副本仍以 B 开头。

若列表允许修改，从反向视图的头部插入 C，再看原列表的尾部。用 List.copyOf 保存的那一份则可作快照对照。

[Oracle · JDK 21 · SequencedCollection.reversed](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/SequencedCollection.html)

<span id="case-068-jep-485"></span>

### JEP 485 · 用 Gatherer 拼出定长窗口

把五个编号元素送入大小为二的定长窗口，观察末尾那个较短的窗口。下游需要明确，它应被保留、补齐，还是由别的环节等候后续数据。

输入 1、2、3、4、5，定长窗口为二时会得到 [1, 2]、[3, 4]、[5]。让最后一个窗口也走到实际写入器，若它只接受成对输入，就需要明确收尾规则。

改用滑动窗口，窗口宽度仍为二。五个数现在组成四对，中间的数各出现两次。按窗口求总和就会重复计数。

[Oracle · JDK 24 · Gatherers.windowFixed / windowSliding](https://docs.oracle.com/en/java/javase/24/docs/api/java.base/java/util/stream/Gatherers.html)

## 订单从哪儿来，请求编号跟到哪儿

<span id="case-031-jep-290"></span>

### JEP 290 · 反序列化入口的对象预算

ObjectInputFilter 在读取时可检查类信息、深度、引用数和数组长度。为旧档案启用限制前，用真实保留下来的正常文档校准边界，尤其留意嵌套层数较多的记录。

一份快照含千行浅层记录，另一份只有一行深层嵌套记录，磁盘体积可能相近。让两份样本经过过滤器，分别记下真正起作用的是哪种限制。

两个对象图可以同样深。让其中一个多出一千个同级条目，比较引用计数与深度，才看得出哪条限制适合这类输入。

[Oracle · JDK 17 · ObjectInputFilter.checkInput](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/ObjectInputFilter.html)

<span id="case-057-jep-415"></span>

### JEP 415 · 让反序列化过滤器理解调用场景

过滤器工厂可在流创建或设置过滤器时按上下文选择、组合策略。为两类来源各留一个样本，其中一个对象只应允许出现在内部格式。

让同一个有效快照分别经过两个入口，断言内部接受而外部拒绝。再保留一份双方约定应通过外部规则的真实合作方样本。

把同一份小样本交给导入任务和缓存读取任务。日志分别记下所选过滤器和最终判断，才能分辨“选错规则”和“规则本身写错”。

[Oracle · JDK 17 · ObjectInputFilter.Config · serialFilterFactory](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/ObjectInputFilter.Config.html)

<span id="case-050-jep-390"></span>

### JEP 390 · 为什么别把值对象当作锁

对装箱基本类型等实例使用同步，在这项提案引入的检查下可能产生警告。给共享计数器配一个归属明确的锁，再说明哪些调用者实际共享这把锁。

为每个计数器准备一个专用于加锁的 private final Object。即使两个计数器的初值相等，它们是否能够并发执行，也已有明确可检验的约定。

把锁对象改成实例私有的 final Object，再检查读和写是否持有同一把锁。两个内容相等的值对象未必有相同身份。

[Oracle · JDK 17 · Value-based Classes](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/doc-files/ValueBased.html)

<span id="case-069-jep-506"></span>

### JEP 506 · 让请求上下文随调用范围结束

请求处理器绑定追踪编号后，下层方法可以读取它，省去层层传参。再嵌套一次绑定，记录进入内层前、内层执行时、返回后各自看见的编号。

在请求边界绑定 `outer`，在嵌套操作中给同一个 `ScopedValue` 绑定 `inner`。正常返回时，操作前、内部及返回后应依次读到 `outer`、`inner`、`outer`。

在内层绑定中抛出异常，回到外层捕获后再读一次。外层值应当恢复，这比只测正常返回多覆盖了一条退出路径。

[Oracle · JDK 25 · ScopedValue.where](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/ScopedValue.html)

## 文件和堆外内存分别由谁收尾

<span id="case-059-jep-421"></span>

### JEP 421 · 把资源释放时间写进调用者的代码

资源持有者可以提供 close，让调用方使用 try-with-resources。分别验证正常返回与处理中途抛异常，检查底层资源在两种情况下都得到释放。

打开小文件后立刻注入解析失败。用可统计 close 次数的替身验证所有权，无需请求垃圾回收，也不用凭感觉等待一段时间。

读文件和关闭文件同时失败时，先看主异常，再看 getSuppressed()。清理过程的错误也值得在测试里留一份。

[Oracle · JDK 21 · Object.finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)

<span id="case-064-jep-454"></span>

### JEP 454 · 堆外内存也要有明确的生命周期

在同一个受限 arena 里创建两个小段，关闭后检查再次访问的结果。把地址交给原生调用时，还要约定对方能保存它多久。

同一 arena 分配的两段内存，即使长度不同也共享生命周期。关闭后分别尝试读取，就能观察这种关系，不必靠猜测进程内存来验证。

切片只改变可见范围。若要在原 arena 关闭后保留四个字节，就在关闭之前复制到独立存储中。

[Oracle · JDK 22 · Arena.close](https://docs.oracle.com/en/java/javase/22/docs/api/java.base/java/lang/foreign/Arena.html)

关掉输入文件后，再读已经复制出来的数量仍应成功。若接手的是仍要读文件的操作，就得先约定由谁关闭。接下来可以给这笔订单加上状态。 [把一串类型判断改成 Java 模式匹配](/zh/reading/field-java-patterns/)
