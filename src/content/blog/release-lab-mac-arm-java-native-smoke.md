---
title: "A Java smoke test for ONNX Runtime on Apple silicon"
description: "Check JVM architecture, native library loading and first inference separately on Apple silicon."
pubDate: 2026-02-20
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "onnxruntime"]
featured: false
draft: false
summaryZh: "在 Apple 芯片上依次核对 JVM 架构、原生库加载和首次推理，分开定位环境与模型问题。"
---

ONNX Runtime 1.24.2 includes a fix for Java support and JAR tests on macOS ARM64. The architecture of the running JVM matters as much as the model of the machine. [microsoft/onnxruntime v1.24.2 · 2026-02-19](https://github.com/microsoft/onnxruntime/releases/tag/v1.24.2)

## From native library load to first inference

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
