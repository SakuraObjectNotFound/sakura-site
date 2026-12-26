---
title: "Plan a dataset transfer before moving the first byte"
description: "Compare two manifests locally. Find missing files, changed contents at the same length and annotations that exist only at the destination."
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","Hugging Face","Data Engineering"]
featured: false
draft: false
summaryZh: "拿两张文件清单做一次离线预演。区分缺失、等长但内容改变的文件，以及只在目标端存在的标注。"
---

Both ends of a dataset transfer report two files. The source copy of `a.txt` says cat. The destination says car. Even the file lengths agree. A count and a size check could easily declare success.

A [Hugging Face account of copying between storage services](https://huggingface.co/blog/hf-s3ream) describes a plan before execution and a check of the destination afterwards. We can borrow those two checkpoints for a local JDK 17 exercise. The program creates temporary fixtures and runs entirely on your computer.

## Inspect the plan before opening the directories

Run `java CopyPlan.java`. It creates two sets of tiny files under the system temporary directory and compares them. Keep the path on the final line so you can inspect the contents.

```java
import java.nio.file.*;
import java.util.*;

public class CopyPlan {
    public static void main(String[] args) throws Exception {
        Path root = Files.createTempDirectory("copy-plan-");
        Path src = Files.createDirectory(root.resolve("src"));
        Path dst = Files.createDirectory(root.resolve("dst"));
        Files.writeString(src.resolve("a.txt"), "cat");
        Files.writeString(dst.resolve("a.txt"), "car");
        Files.writeString(src.resolve("b.txt"), "bird");
        Files.writeString(dst.resolve("notes.txt"), "keep");
        long total = 0;
        try (var files = Files.list(src)) {
            for (var from : files.sorted().toList()) {
                var to = dst.resolve(from.getFileName());
                if (Files.notExists(to)) System.out.println("ADD " + to.getFileName());
                else if (Files.mismatch(from, to) == -1) continue;
                else System.out.println("CHANGE " + from.getFileName());
                total = Math.addExact(total, Files.size(from));
            }
        }
        System.out.println("planned bytes " + total);
        System.out.println("fixture " + root);
    }
}
```

Expect `CHANGE a.txt` and `ADD b.txt`, totalling seven planned bytes. Both versions of `a.txt` occupy three bytes. [Files.mismatch](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html) locates the first differing byte and returns −1 for identical contents. This estimate assumes whole-file transfers. A service that reuses chunks may transfer less.

## Recalculate after a partial run

After creating `notes.txt`, add `Files.copy(src.resolve("b.txt"), dst.resolve("b.txt"));` to simulate a previous run that finished only the second file. The plan should shrink to three bytes. Change car to cat in the destination fixture and the planned byte count drops to zero.

Look in the destination. The annotation in `notes.txt` survives because the planner walks only the source. This suits an additive transfer. An exact mirror would need a separate list of destination-only files and a decision from the data owner about each one.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `CopyPlan.java`

## Reflection

The source says cat. The destination says car. Changing a single letter gets my cat back, but a whole-file transfer still costs three bytes. When the bar sticks at 99%, show me “a.txt, 3 bytes remaining.” At least I know where to look for the cat.

## A question to consider

The file says cat today. Someone changes it to car overnight and back to cat before dawn. The file passes a byte comparison both mornings. Can two matching manifests tell you whether a car visited in the night?
