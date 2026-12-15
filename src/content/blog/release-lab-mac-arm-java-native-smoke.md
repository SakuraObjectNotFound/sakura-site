---
title: "A Java smoke test for ONNX Runtime on Apple silicon"
description: "Java travels well. The native library still asks which chip is hosting. ONNX Runtime 1.24.2 includes a fix for Java support and JAR tests on macOS ARM64. The architecture of the running JVM matters as much as the model of the machine."
pubDate: 2026-02-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "onnxruntime"]
featured: false
draft: false
summaryZh: "Java 说跨平台，原生库请你先报一下芯片型号。ONNX Runtime 1.24.2 的修复清单里有一项专门针对 macOS ARM64 上的 Java 支持。验证发布包时，进程实际运行的架构和机器型号都要记。"
---

ONNX Runtime 1.24.2 includes a fix for Java support and JAR tests on macOS ARM64. The architecture of the running JVM matters as much as the model of the machine. [microsoft/onnxruntime v1.24.2 · 2026-02-19](https://github.com/microsoft/onnxruntime/releases/tag/v1.24.2)

## Try it in your project

Start the application’s JDK on the target Mac. Put com.microsoft.onnxruntime:onnxruntime:1.24.2 on the class path and run the probe below. Once the environment opens, create a session for a small model you already ship and record its input names. Loading native code and parsing a particular model exercise two separate boundaries.

```java
import ai.onnxruntime.OrtEnvironment;

class NativeProbe {
    public static void main(String[] args) throws Exception {
        System.out.println(System.getProperty("os.arch"));
        try (var environment = OrtEnvironment.getEnvironment()) {
            System.out.println(environment.getVersion());
        }
    }
}
```

Save as `NativeProbe.java`. On macOS, run `java -cp onnxruntime-1.24.2.jar NativeProbe.java`, using the actual path to your JAR.

The probe compiles with Java 17 and this JAR. A Windows x64 comparison run printed the architecture and stopped during native DLL initialization. The macOS ARM64 result requires a run on that architecture.

## Reflections

Save the probe output with the JDK architecture and the Maven coordinate. If the session fails, the first probe still tells you how far the process got.

## A question to consider

Which CI machine actually runs the JVM closest to the one you ship?
