---
title: "Finding a missed warm-up path in Java class-loading logs"
description: "Create two dynamic CDS archives on JDK 21 and trace the same dictionary class to either a shared archive or the application JAR."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","JVM","CDS"]
featured: false
draft: false
summaryZh: "用 JDK 21 生成两份动态 CDS 归档，比较同一个词典类从共享归档和 JAR 加载时留下的日志。"
---
Two runs of a tiny dictionary program both print 3. The answer tells us little about what happened during the earlier training run. The class-loading log gives us two useful fields, the name of a class and where it came from.

A [Project Leyden update](https://inside.java/2026/12/14/training-java-ahead-of-time-updates/) describes moving work such as class loading, linking and method profiling earlier. This smaller experiment uses [dynamic class data sharing on JDK 21](https://docs.oracle.com/en/java/javase/21/vm/class-data-sharing.html). It checks the source of one class and uses only the CDS options available on that JDK.

## Keep the JAR fixed and change the training path

Save `WarmTerms.java` in a fresh directory. The PowerShell commands below run `java` four times. The two commands with `ArchiveClassesAtExit` are training runs. On exit they save eligible classes loaded during that run to a `.jsa` file. The two commands with `SharedArchiveFile` are the launches we want to compare. Each reads the archive created in the preceding run.

Only the run creating `skip.jsa` takes the `skip` argument and exits before looking up the dictionary. Both runs reading the archives consult the dictionary. The single quotes in the packaging command protect the dollar sign in the nested class name.

```java
import java.util.List;

public class WarmTerms {
    static final class Dictionary {
        static int count() {
            return List.of("invoice", "credit", "receipt").size();
        }
    }

    public static void main(String[] args) {
        if (args.length > 0 && args[0].equals("skip")) return;
        System.out.println(Dictionary.count());
    }
}
```

Check the folder path before you start. On our Windows run with JDK 21 a Chinese character in the path triggered `Skipping WarmTerms: Unsupported location`. Both archives existed, yet both runs loaded the dictionary from the JAR. If you see this warning, copy just the source to a fresh folder with a simple ASCII path and start again at compilation. Leave the old archives behind.

```powershell
javac WarmTerms.java
jar --create --file terms.jar WarmTerms.class 'WarmTerms$Dictionary.class'
java -XX:ArchiveClassesAtExit=terms.jsa -cp terms.jar WarmTerms
java -Xshare:on -XX:SharedArchiveFile=terms.jsa -Xlog:class+load=info:file=classes.log -cp terms.jar WarmTerms
Select-String -Path classes.log -Pattern 'WarmTerms'
java -XX:ArchiveClassesAtExit=skip.jsa -cp terms.jar WarmTerms skip
java -Xshare:on -XX:SharedArchiveFile=skip.jsa -Xlog:class+load=info:file=skip.log -cp terms.jar WarmTerms
Select-String -Path skip.log -Pattern 'WarmTerms'
```

## Check the nested class

On HotSpot 21.0.10, the main class came from the shared archive in both logs. The difference appeared on the line for `WarmTerms$Dictionary`.

| Log | Text in the dictionary’s source field |
| --- | --- |
| classes.log | `shared objects file (top)` |
| skip.log | A file path ending in `terms.jar` |

A check for the main class alone would suggest equal coverage. Keep the JDK, JAR and working directory fixed. Regenerate both archives whenever you rebuild the JAR. The strict `-Xshare:on` option is useful for diagnosis. Read any startup error before interpreting a missing log entry.

## Apply the test to a service

Pick a path used after startup, such as a product synonym lookup. Supply a local vocabulary and issue one query during training. Find the parser class in the loading log. Drop that query for the control run. Once both versions return a valid answer, measure first-request latency across several fresh processes.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `WarmTerms.java`

## Reflection

The main class signed in on both runs, and the console handed out a 3 to each. On that evidence alone, the dictionary class gets credit for warming up even when it had to come straight from the JAR.

## A question to consider

Both archives are on disk. Both logs say the dictionary came from `terms.jar`. Will dropping `skip` from a command settle it? Look back at the warning from archive creation and decide where to restart the experiment.
