---
category: "technology"
weight: 28
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Module.html"
sourceDate: "2026-12-22"
title: "Java 程序在开发机能跑，交付后为什么打不开"
description: "预览能跑，导出缺组件。拿一张验收单分清运行时缺模块、应用包缺文件和访问限制，最后再量启动时间。"
byline: "objectnotfound"
signal: "JEP 261 · JEP 320 · JEP 403 · JEP 282 · JEP 310 · JEP 341 · JEP 350 · JEP 483 · JEP 514"
sourceLabel: "对照文档 · JEP 261"
readBasis: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNote: "要验收这个包，我想抢在演示的人点第二张报表之前，先按一下“导出”。等到下班要交表了，才知道导出用的组件还留在开发机上。首页倒是开得飞快，可当初替我省下的那点体积，能把这张表换回来吗？"
question: "假设精简包能快几秒启动，导出却要另装组件。什么样的使用记录，足以让你决定把导出装回默认包？"
---
演示的人打开第一张报表，又打开第二张。轮到你验收，直接按“导出”。这份练习约定预览只需标准库，导出还得加载一个随应用交付的提供者。

拿同一张报表，先在开发目录试，再到只放交付包的空目录试。把预期和实际分两列记。下面是**一组故意留错的样例**。

| 检查 | 开发目录 | 交付目录 |
| --- | --- | --- |
| 预览销售表 | 12 行 | 12 行 |
| 导出销售表 | 12 行 | 未找到提供者 |
| 应用文件清单 | 有导出组件 | 缺导出组件 |

先按打包清单补回同版本组件，保持启动参数不变，重新导出并核对 12 行。若仍失败，保存第一条异常。附带的 Java 运行时和应用自己的依赖要分开盘点，查一遍模块还看不见应用目录里缺了哪个文件。

## 在打包目录里核对依赖

<span id="case-029-jep-282"></span>

### JEP 282 · 用 jlink 给命令行程序配运行时

把根模块交给 jlink，它会沿模块依赖组装运行时映像。用映像自带的 java 启动程序，再单独跑一次平时很少使用的服务提供者。

若报表只有导出时才用 JDBC，就同时试本地报表和临时数据库导出。把映像里的模块清单与应用依赖清单摆在一起，缺失的驱动才有具体的排查起点。

在交付物里执行 bin/java --list-modules，和开发机的结果分开放。开发机能列出 java.sql，并不能证明压缩包里也有它。

[Oracle · JDK 17 · jlink --add-modules](https://docs.oracle.com/en/java/javase/17/docs/specs/man/jlink.html)

<span id="case-028-jep-261"></span>

### JEP 261 · 一个包为什么不能被别的模块访问

使用方需要能读取提供方，提供方也要导出那个包。框架若要通过反射访问内部成员，还要单独检查包是否开放。

假设 billing 模块读取 ledger。导出 ledger.api 能让公开的 Invoice 类型可见；向映射工具开放 ledger.internal 解决的却是另一类访问检查。先记录报错动作，再决定该改哪一条。

把 billing 的 requires 留着，仅撤销 ledger.api 的导出。编译错误里仍会出现 ledger 的名字，这正好说明“认识这个模块”和“能用这个包”是两道检查。

[Oracle · JDK 17 · Module.canRead / isExported / isOpen](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Module.html)

<span id="case-034-jep-320"></span>

### JEP 320 · 旧项目升级时消失的 JAXB 模块

JDK 11 移除了相应的 Java EE 和 CORBA 模块。翻一份导入 javax.xml.bind 的老工程，分清编译所需的 API 与运行时实现，再用升级前保存的 XML 样本试读。

补齐 API 包后工程可能已经能编译，创建绑定上下文时仍可能失败。把“成功创建上下文”和“读回一个历史元素”都列为升级验收项。

拿一份带命名空间的旧 XML 做往返测试。比较根元素的本地名和命名空间 URI，前缀换个字母仍可能表示同一个名字。

[Oracle · JDK 17 · JAXB · java.xml.bind](https://docs.oracle.com/en/java/javase/17/migrate/removed-tools-and-components.html)

<span id="case-054-jep-403"></span>

### JEP 403 · 依赖为什么突然读不到 JDK 内部成员

依赖深层反射的旧库在升级后可能失败。先从异常中找出具体的包和库的栈帧，再核对公开 API 或新版依赖是否已经支持原来的操作。

工单中把依赖版本和包名放在一起。若新版库已移除相应反射调用，就复测原来的调用入口，再决定是否需要继续保留虚拟机级的例外设置。

在依赖升级前后各保存一份 jdeps --jdk-internals 输出。静态检查干净后，仍要运行反射加载的那条功能路径。

[Oracle · JDK 17 · --add-opens](https://docs.oracle.com/en/java/javase/17/migrate/migrating-jdk-8-later-jdk-releases.html)

## 预览和导出都跑通后，再量启动

<span id="case-032-jep-310"></span>

### JEP 310 · 让多个 Java 进程共享类数据

应用类数据共享允许进程从归档映射预先准备的类元数据。保持类路径和归档输入一致，分别观察启动耗时、共享内存和私有内存。

先启动一个副本记录基线，再用同一归档启动第二个。系统若提供按比例分摊的驻留内存指标，可比较两次合计值，同时留一组相同负载、关闭共享的结果作对照。

让两个实例同时驻留，再关闭一个。若监控把共享页给两个进程各记了一遍，按实例简单相加会高估实际占用。

[Oracle · JDK 17 · Class Data Sharing](https://docs.oracle.com/en/java/javase/17/vm/class-data-sharing.html)

<span id="case-041-jep-341"></span>

### JEP 341 · JDK 随包提供的默认 CDS 归档

用同一个短命令比较默认共享与关闭共享两种启动，尽量让文件系统缓存状态可比，再解释两组耗时。

交替运行默认共享与关闭共享的命令，别把一组全放在最前面。保留每次观测，免得一次慢文件读取悄悄藏进均值。

启动时加上 -Xlog:cds=info，先看实际打开了哪个归档。日志能把“文件随 JDK 安装”和“这次启动用上了它”分开。

[Oracle · JDK 17 · Default CDS Archive](https://docs.oracle.com/en/java/javase/17/vm/class-data-sharing.html)

<span id="case-043-jep-350"></span>

### JEP 350 · 在应用退出时留下类数据归档

分别用常规启动和低频功能训练，之后用同一个启动请求配两份归档，看类加载日志的差别。

只访问首页的训练可能根本没有加载 PDF 生成器。第二次训练时触发导出，再比较两次正式启动还有哪些类需要现场寻找。

训练时分别指定 `-XX:ArchiveClassesAtExit=home.jsa` 和 `-XX:ArchiveClassesAtExit=export.jsa`。让进程正常退出，使用相同的 JDK 和类路径，逐个用 `-XX:SharedArchiveFile` 加载这两份归档。

[Oracle · JDK 17 · -XX:ArchiveClassesAtExit](https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html#creating-a-dynamic-cds-archive-file-with--xxsharedarchivefile)

## 升级运行时，留住可复查的训练输入

<span id="case-066-jep-483"></span>

### JEP 483 · 把类加载和链接工作挪到训练运行

让小服务完成一轮启动训练，再比较带缓存与不带缓存的后续启动。既记进入 main 的时间，也记第一条成功请求的时间。

每次测量都起新进程，并发送完全相同的首个请求。只训练启动过程的缓存可以帮助更快进入 main，惰性加载的渲染器仍可能要等真实首访才出现。

两次启动都先记录“端口已监听”，再记第一次可用响应。若只有前一个时间提前，用户未必能更早拿到结果。

[Oracle · JDK 24 · -XX:AOTCache](https://docs.oracle.com/en/java/javase/24/docs/specs/man/java.html#ahead-of-time-cache)

<span id="case-070-jep-514"></span>

### JEP 514 · 怎样让 AOT 缓存训练容易复现

把训练调用与生产启动分成可复现的两步，把 JDK 构建号、类路径和训练负载放在同一份记录里。这样依赖更新后，接手的人才能重新生成可比的缓存。

把训练命令、样本和产物校验和记在同一发布记录里。升级库后重新生成并测首个有效请求，生成了文件这件事本身并不能说明覆盖范围依然相同。

让另一位同事在空目录重跑训练。比较实际加载的类和第一条请求耗时，缓存文件大小相同并不足以复现实验。

[Oracle · JDK 25 · -XX:AOTCacheOutput](https://docs.oracle.com/en/java/javase/25/docs/specs/man/java.html#ahead-of-time-cache)

如果导出成功、接收方却拒绝文件，下一步比较字节。 [JDK 升级后，分清文件、字符集与网络的变化](/zh/reading/field-jdk-io/)
