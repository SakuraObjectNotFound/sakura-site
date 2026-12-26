---
category: "technology"
weight: 28
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Module.html"
sourceDate: "2026-12-22"
titleZh: "Java 报表预览有十二行，交付后为什么导不出来？"
descriptionZh: "预览能跑，导出缺组件。拿一张验收单分清运行时缺模块、应用包缺文件和访问限制，最后再量启动时间。"
bylineZh: "objectnotfound"
signalZh: "JEP 261 · JEP 320 · JEP 403 · JEP 282 · JEP 310 · JEP 341 · JEP 350 · JEP 483 · JEP 514"
sourceLabelZh: "对照文档 · JEP 261"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "演示的人还想再开一张报表，鼠标能不能借我一下？就点一下“导出”。预览里齐齐整整十二行，下了班等着交表，才知道负责导出的那位还留在开发机上。早知道该请它也来参加验收。"
questionZh: "假设精简包能快几秒启动，导出却要另装组件。什么样的使用记录，足以让你决定把导出装回默认包？"
titleEn: "Twelve rows in preview. Why does Export fail in the Java release?"
descriptionEn: "Preview works and export fails. Check the runtime, application files and access rules separately before spending time on startup tuning."
bylineEn: "objectnotfound"
signalEn: "JEP 261 · JEP 320 · JEP 403 · JEP 282 · JEP 310 · JEP 341 · JEP 350 · JEP 483 · JEP 514"
sourceLabelEn: "Reference · JEP 261"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "One more preview? Could I borrow the mouse for a second? I just want to click Export. Twelve tidy rows on screen and, come closing time, the component that can deliver them is still back on the developer’s machine. We should have invited it to the demo."
questionEn: "Suppose a smaller package saves a few seconds at startup but leaves people to install export support separately. What usage records would persuade you to put export back in the default package?"
---
The presenter opens one report after another. All twelve sales rows are there. You take the mouse, click Export and get “Provider not found”.

In this exercise Java’s built-in features can draw the preview. Only when you click Export does the application look for a separate component to write the file. That component is the provider in the error message.

Use the table for this exercise. There’s nothing to download. The development directory contains the files the developer normally uses. The delivery directory contains only the files unpacked from the customer’s archive. Both preview and export should show 12 rows. Which check first tells you that the two copies behave differently?

| Check | Development | Release |
| --- | --- | --- |
| Preview sales report | 12 rows | 12 rows |
| Export sales report | 12 rows | Provider missing |
| Application inventory | Export component present | Component absent |

Restore the matching component from the package manifest, keep the launch arguments fixed and check all 12 exported rows. If it still fails, save the first exception. The runtime and the application have separate inventories. A runtime module list alone cannot tell you which application file went missing.

## Check dependencies inside the package

<span id="case-029-jep-282"></span>

### JEP 282 · jlink: The Java Linker

Keep two inventories. The first lists the modules in the Java runtime. The `jlink` tool assembles that runtime from selected modules and their dependencies. The second lists files shipped by the application, including our missing export component.

If the report uses JDBC only on export, test an export against a disposable database as well as a local report. Keep the modules found in the image beside the dependency inventory, so a missing driver has somewhere concrete to be traced.

Run bin/java --list-modules inside the delivered image. Seeing java.sql on a developer’s machine tells you little about the archive a customer unpacked.

[Oracle · JDK 17 · jlink --add-modules](https://docs.oracle.com/en/java/javase/17/docs/specs/man/jlink.html)

<span id="case-028-jep-261"></span>

### JEP 261 · Module System

The consumer needs a readability edge, and the producer must export the package. Deep reflection asks a separate question about openness.

Suppose module billing reads ledger. Exporting ledger.api makes its public Invoice type accessible; opening ledger.internal to a mapper addresses a different access check. Record which operation actually failed before changing either declaration.

Keep the requires directive in billing and withdraw the export of ledger.api. The compiler can name ledger in the error even though the package is inaccessible.

[Oracle · JDK 17 · Module.canRead / isExported / isOpen](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Module.html)

<span id="case-034-jep-320"></span>

### JEP 320 · Remove the Java EE and CORBA Modules

JEP 320 removed Java EE and CORBA modules from JDK 11. Inspect a historical build that imports javax.xml.bind, identify its API and runtime dependencies, and test reading an existing XML fixture after the migration.

A project can compile after adding the API jar and still fail when it tries to create a binding context. Make creating that context and reading one historical element explicit checks in the migration run.

Round-trip an old XML file with namespaces. Compare the root’s local name and namespace URI. Two different prefixes can denote the same name.

[Oracle · JDK 17 · JAXB · java.xml.bind](https://docs.oracle.com/en/java/javase/17/migrate/removed-tools-and-components.html)

<span id="case-054-jep-403"></span>

### JEP 403 · Strongly Encapsulate JDK Internals

An old library doing deep reflection may fail after an upgrade. Identify the library frame and the specific package in the exception, then check whether a supported public API or a newer library release covers the same operation.

Keep the failing dependency's version with the package name in the ticket. If a newer release removes that reflective access, retest the original caller before carrying a JVM-wide exception forward into another deployment.

Save jdeps --jdk-internals output before and after a dependency update. Exercise reflective loading even if the static report is clean.

[Oracle · JDK 17 · --add-opens](https://docs.oracle.com/en/java/javase/17/migrate/migrating-jdk-8-later-jdk-releases.html)

## Measure startup once both features work

<span id="case-032-jep-310"></span>

### JEP 310 · Application Class-Data Sharing

Application Class-Data Sharing lets multiple JVM processes map prepared class metadata from the same archive. Compare startup time and shared versus private memory across the pair, keeping the class path and archive inputs fixed.

Launch one replica, record the baseline, then launch the second from the same archive. On a system reporting proportional set size, compare the sum before and after. Keep a no-sharing run with identical service inputs for context.

Keep two instances alive and stop one. Adding their resident sizes can overstate physical use when both counts include the same shared pages.

[Oracle · JDK 17 · Class Data Sharing](https://docs.oracle.com/en/java/javase/17/vm/class-data-sharing.html)

<span id="case-041-jep-341"></span>

### JEP 341 · Default CDS Archives

Start identical short-lived commands with normal sharing and with sharing disabled. Observe startup under comparable filesystem-cache conditions before attributing the difference to CDS.

Alternate normal and disabled-sharing launches to spread both groups across the test period. Preserve each observation so one slow filesystem read does not disappear inside a single average.

Start with -Xlog:cds=info and identify the archive actually opened. An installed archive may have played no part in this launch.

[Oracle · JDK 17 · Default CDS Archive](https://docs.oracle.com/en/java/javase/17/vm/class-data-sharing.html)

<span id="case-043-jep-350"></span>

### JEP 350 · Dynamic CDS Archives

Train one run on the common startup path and a second on a less frequent feature. Compare class-loading logs when each archive is used with the same future invocation.

An archive trained only on the home page may never see the PDF generator. Trigger a PDF export in the second training run, then compare which classes the two launches must still find at run time.

Run the two training sessions with `-XX:ArchiveClassesAtExit=home.jsa` and `-XX:ArchiveClassesAtExit=export.jsa` respectively. Let each process exit normally. Keep the JDK and class path fixed as you load each archive in turn with `-XX:SharedArchiveFile`.

[Oracle · JDK 17 · -XX:ArchiveClassesAtExit](https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html#creating-a-dynamic-cds-archive-file-with--xxsharedarchivefile)

## Carry a reproducible training input into the next runtime

<span id="case-066-jep-483"></span>

### JEP 483 · Ahead-of-Time Class Loading & Linking

Train a small service through startup and compare the next launch with and without the resulting cache. Measure readiness at the first successful request as well as at entry to main.

Use a new process for every measurement and issue the identical first request. A cache trained on startup may help reach main quickly while leaving a lazily loaded renderer to the first real request.

Record both the listening socket and the first usable response. An earlier bind alone may save the user no time.

[Oracle · JDK 24 · -XX:AOTCache](https://docs.oracle.com/en/java/javase/24/docs/specs/man/java.html#ahead-of-time-cache)

<span id="case-070-jep-514"></span>

### JEP 514 · Ahead-of-Time Command-Line Ergonomics

Keep the training invocation and the production launch as distinct, reproducible steps. Record the JDK build, class path and training workload together so that another maintainer can reproduce the cache after a dependency change.

Archive the exact command and training fixture in the same release record as the produced cache's checksum. Reproduce it after a library update and remeasure the first useful request. A successful build can still change coverage.

Ask a colleague to repeat training in an empty directory. Compare loaded classes and first-request latency. Equal file sizes alone tell you little.

[Oracle · JDK 25 · -XX:AOTCacheOutput](https://docs.oracle.com/en/java/javase/25/docs/specs/man/java.html#ahead-of-time-cache)

If export succeeds and the recipient still rejects the file, compare its bytes. [Separating file, encoding and network changes in a JDK upgrade](/reading/field-jdk-io/)
